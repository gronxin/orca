import { isPrintModeHeadlessOneShotCommand, optionName } from './print-mode-headless-command'

const NON_INTERACTIVE_FLAGS = new Set([
  '--acp',
  '--list',
  '--export',
  '--service-start',
  '--service-stop',
  '--service-status',
  '--help',
  '-h',
  '--version',
  '-v'
])
const NON_INTERACTIVE_COMMANDS = new Set([
  'acp',
  'model',
  'auth',
  'login',
  'logout',
  'delete',
  'rename',
  'update',
  'exit'
])
const VALUE_FLAGS = new Set(['-C', '--model', '--effort', '--permission-mode', '--resume'])

export function isDoubaoNonInteractiveCommand(tokens: readonly string[]): boolean {
  if (isPrintModeHeadlessOneShotCommand(tokens)) {
    return true
  }
  for (let index = 1; index < tokens.length; index++) {
    const token = tokens[index]
    if (token === '--') {
      return false
    }
    const name = optionName(token)
    if (NON_INTERACTIVE_FLAGS.has(name) || NON_INTERACTIVE_COMMANDS.has(token)) {
      return true
    }
    if (VALUE_FLAGS.has(name) && !token.includes('=') && !tokens[index + 1]?.startsWith('-')) {
      index++
    }
  }
  return false
}
