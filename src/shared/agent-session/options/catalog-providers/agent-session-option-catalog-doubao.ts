import { agentChoiceCliApply } from '../../../agent-launch/choices/agent-choice-cli-apply'
import type { AgentSessionOptionCatalog } from './agent-session-option-catalog-types'

export const DOUBAO_SESSION_OPTION_CATALOG: AgentSessionOptionCatalog = {
  supportsWorkerLaunchPreferences: true,
  models: [],
  modelApply: agentChoiceCliApply(
    'doubao',
    [{ kind: 'value', names: ['--model'], lift: 'separate-and-long-equals' }],
    '--model'
  ),
  discoveredModelsAreAuthoritative: true,
  defaultModelIsCliDefault: true,
  hostListingNamesConfiguredModel: true,
  unknownModelOptions: [
    {
      id: 'effort',
      label: 'Reasoning effort',
      category: 'thought_level',
      kind: {
        type: 'select',
        choices: ['none', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max'].map((level) => ({
          value: level,
          label: level
        })),
        defaultValue: ''
      },
      apply: agentChoiceCliApply(
        'doubao',
        [{ kind: 'value', names: ['--effort'], lift: 'separate-and-long-equals' }],
        '--effort'
      )
    }
  ]
}
