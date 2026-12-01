import {
  AcpAgentConnection,
  type AcpAgentConnectionOptions
} from '../acp/process/acp-agent-connection'
import type { ProviderProcessLaunch } from '../provider-process/provider-process-launch'
import type { AcpSessionStarted, AcpSessionStartOptions } from '../acp/protocol/acp-session-setup'
import type { AcpSessionEvent } from '../acp/protocol/acp-session-events'
import {
  SetSessionModeResponseSchema,
  type SessionConfigOption,
  type SessionModeState
} from '../acp/generated/acp-protocol.generated'

export function createDoubaoAcpConnection(
  launch: ProviderProcessLaunch,
  options: AcpAgentConnectionOptions = {}
): AcpAgentConnection {
  return new DoubaoAcpConnection(launch, options)
}

// Doubao exposes permissions through session/set_mode, outside its model/effort config options.
class DoubaoAcpConnection extends AcpAgentConnection {
  private modes: SessionModeState | null = null
  private configOptions: SessionConfigOption[] = []
  private providerSessionId: string | undefined

  constructor(launch: ProviderProcessLaunch, options: AcpAgentConnectionOptions) {
    super(launch, options)
    super.subscribe((event) => {
      if (event.kind !== 'known' || event.notification.sessionId !== this.providerSessionId) {
        return
      }
      const { update } = event.notification
      if (update.sessionUpdate === 'config_option_update') {
        this.configOptions = update.configOptions
      } else if (update.sessionUpdate === 'current_mode_update' && this.modes) {
        this.modes = { ...this.modes, currentModeId: update.currentModeId }
      }
    })
  }

  private withModeOptions(): SessionConfigOption[] {
    return this.modes
      ? [
          ...this.configOptions,
          {
            id: 'mode',
            name: 'Mode',
            category: 'mode',
            type: 'select',
            currentValue: this.modes.currentModeId,
            options: this.modes.availableModes.map(({ id, name }) => ({ value: id, name }))
          }
        ]
      : this.configOptions
  }

  override async start(
    options: AcpSessionStartOptions,
    received?: (started: AcpSessionStarted) => void
  ): Promise<AcpSessionStarted> {
    const decorate = (started: AcpSessionStarted): AcpSessionStarted => {
      if (this.providerSessionId === undefined) {
        this.providerSessionId = started.sessionId
        this.modes = started.response.modes ?? null
        this.configOptions = started.response.configOptions ?? []
      }
      started.response.configOptions = this.withModeOptions()
      return started
    }
    const started = await super.start(options, (response) => received?.(decorate(response)))
    return decorate(started)
  }

  override subscribe(listener: (event: AcpSessionEvent) => void): () => void {
    return super.subscribe((event) => {
      if (
        event.kind === 'known' &&
        event.notification.sessionId === this.providerSessionId &&
        event.notification.update.sessionUpdate === 'config_option_update'
      ) {
        listener({
          ...event,
          notification: {
            ...event.notification,
            update: { sessionUpdate: 'config_option_update', configOptions: this.withModeOptions() }
          }
        })
      } else {
        listener(event)
      }
    })
  }

  override async setConfigOption(...args: Parameters<AcpAgentConnection['setConfigOption']>) {
    const [configId, value, meta, received, timeoutMs = null] = args
    if (configId !== 'mode') {
      const result = await super.setConfigOption(
        configId,
        value,
        meta,
        (response) => {
          this.configOptions = response.configOptions
          received?.({ ...response, configOptions: this.withModeOptions() })
        },
        timeoutMs
      )
      return { ...result, configOptions: this.withModeOptions() }
    }
    if (
      typeof value !== 'string' ||
      !this.providerSessionId ||
      !this.modes?.availableModes.some(({ id }) => id === value)
    ) {
      throw new Error('Doubao does not offer the requested session mode')
    }
    const result = await this.peer.request(
      'session/set_mode',
      { sessionId: this.providerSessionId, modeId: value, ...(meta ? { _meta: meta } : {}) },
      { timeoutMs }
    )
    SetSessionModeResponseSchema.parse(result)
    if (this.modes.currentModeId !== value) {
      throw new Error('Doubao did not confirm the requested session mode')
    }
    const response = { configOptions: this.withModeOptions() }
    received?.(response)
    return response
  }
}
