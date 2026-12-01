import type { TuiAgentConfigSource } from './tui-agent-config-types'

export const DOUBAO_TERMINAL_CONFIG: TuiAgentConfigSource = {
  detectCmd: 'doubao',
  promptInjectionMode: 'stdin-after-start',
  draftPasteReadySignal: 'render-cursor-after-bracketed-paste',
  draftPasteReadyTimeoutMs: 20_000
}
