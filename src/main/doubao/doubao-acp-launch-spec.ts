import { join } from 'node:path'
import type { AcpLaunchSpec } from '../acp/launch/acp-launch-contract'
import { directoryAccountBinding } from '../acp/launch/acp-account-binding'
import { writeFolderContextFile } from '../acp/launch/acp-folder-context-file'
import type { StructuredAgentSessionHistory } from '../native-chat/conversation-adoption/structured-agent-cli-conversations'
import { DOUBAO_MODEL_LISTING_ARGS, parseDoubaoModelListing } from './doubao-model-listing'

const DOUBAO_SESSION_HISTORY: StructuredAgentSessionHistory = {
  rowAgents: [],
  rowSessionId: (link) => link.handle.nativeId,
  parseResumeArgs: () => null
}

// The native CLI uses the OS data root; its npm launcher reads the same environment.
const accountVariable =
  process.platform === 'win32'
    ? 'LOCALAPPDATA'
    : process.platform === 'linux'
      ? 'XDG_DATA_HOME'
      : 'HOME'

export const DOUBAO_LAUNCH_SPEC: AcpLaunchSpec = {
  agent: 'doubao',
  command: 'doubao',
  args: ({ model }) => [
    'acp',
    'serve',
    '--permission-mode',
    'default',
    ...(model ? ['--model', model] : [])
  ],
  launchesWithModel: true,
  env: {},
  dialect: {
    clientCapabilities: { elicitation: { form: {} } },
    interactionModes: { default: 'default', plan: 'plan' },
    linksFileMentions: true,
    sessionInOtherFolder: (error) =>
      error.code === -32602 && error.message.includes('different working directory')
  },
  loginCommand: ['doubao', 'login'],
  permissionModeConfig: {
    values: { ask: 'default', 'full-access': 'bypass_permissions' },
    fullAccessAnswersRequests: true
  },
  account: directoryAccountBinding(accountVariable, (homePath, env) =>
    process.platform === 'win32'
      ? (env.LOCALAPPDATA ?? join(homePath, 'AppData', 'Local'))
      : process.platform === 'linux'
        ? join(homePath, '.local', 'share')
        : homePath
  ),
  installDirectories: () => [],
  minimumVersions: ['2.38.4'],
  modelDiscovery: {
    kind: 'command',
    args: DOUBAO_MODEL_LISTING_ARGS,
    parse: parseDoubaoModelListing,
    listingNamesConfiguredModel: true
  },
  instructions: async ({ text, cwd }) => {
    await writeFolderContextFile(cwd, 'AGENTS.md', 'Doubao CLI', text)
    return {}
  },
  instructionsInWorkspace: true,
  transcriptImport: null,
  sessionHistory: DOUBAO_SESSION_HISTORY,
  // No session/delete or session/close: a naming probe would leave a conversation in its history.
  keepsEverySession: true
}
