import type { AgentJournalSubmission } from '../../journal/agent-session-journal-types'

export const DISPATCH_DOUBT_WRITE_OUTCOME_UNKNOWN = 'provider_write_outcome_unknown'

export const isAdmissionOnlyUnknown = (submission: AgentJournalSubmission): boolean =>
  submission.dispatchState === 'unknown' &&
  submission.resolvedAt === null &&
  submission.reason === DISPATCH_DOUBT_WRITE_OUTCOME_UNKNOWN

export type AgentSessionProviderReceived =
  | { full: number[] }
  | { add?: number[]; remove?: number[] }

export function providerReceivedCap(agent: string): number {
  return agent === 'claude' ? 64 : agent === 'codex' ? 256 : 0
}

export function validProviderReceived(hint: AgentSessionProviderReceived, cap: number): boolean {
  if (!hint || typeof hint !== 'object') {
    return false
  }
  const valid = (items: number[]): boolean =>
    Array.isArray(items) &&
    items.length <= cap &&
    !Array.from(items).some((item) => !Number.isSafeInteger(item) || item <= 0)
  if ('full' in hint) {
    return Object.keys(hint).length === 1 && valid(hint.full)
  }
  const { add, remove } = hint
  return (
    (add !== undefined || remove !== undefined) &&
    Object.keys(hint).every((key) => key === 'add' || key === 'remove') &&
    (add === undefined || valid(add)) &&
    (remove === undefined || valid(remove)) &&
    (add?.length ?? 0) + (remove?.length ?? 0) <= cap
  )
}
