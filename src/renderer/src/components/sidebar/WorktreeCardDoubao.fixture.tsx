import { useAppStore } from '@/store'
import { defineFixture } from '../../component-fixtures/component-fixture'
import WorktreeCard from './workspace-card/surface/WorktreeCard'
import {
  FIXTURE_REPO,
  makeWorktree,
  seedWorkspaces,
  type WorkspaceSeed
} from './worktree-card-slot-fixture-seeds'

const seed: WorkspaceSeed = {
  id: 'wt-doubao',
  name: 'doubao-workspace',
  agents: [{ agentType: 'doubao', state: 'working', minutesAgo: 0 }]
}
const now = 1_796_182_000_000
const tabId = `${seed.id}-tab-0`
const leafId = '00000000-0000-4000-8000-000000000000'
const paneKey = `${tabId}:${leafId}`

function setup(shellForeground = false, restored = false): void {
  seedWorkspaces([seed], now)
  useAppStore.setState((state) => ({
    agentStatusByPaneKey: state.agentStatusByPaneKey.replace([[paneKey, null]]),
    tabsByWorktree: {
      ...state.tabsByWorktree,
      [seed.id]: state.tabsByWorktree[seed.id].map((tab) => ({
        ...tab,
        title: 'Terminal 2',
        defaultTitle: 'Terminal 2',
        ...(restored ? { restoredFromSession: true as const } : { launchAgent: 'doubao' as const })
      }))
    },
    terminalLayoutsByTabId: {
      ...state.terminalLayoutsByTabId,
      [tabId]: {
        root: { type: 'leaf', leafId },
        activeLeafId: leafId,
        expandedLeafId: null
      }
    },
    runtimePaneTitlesByTabId: { ...state.runtimePaneTitlesByTabId, [tabId]: { 1: 'Terminal 2' } },
    paneForegroundAgentByPaneKey: {
      ...state.paneForegroundAgentByPaneKey,
      [paneKey]: {
        agent: shellForeground ? null : 'doubao',
        agentEvidence: 'process-read',
        shellForeground
      }
    }
  }))
}

function Card() {
  return (
    <div className="bg-worktree-sidebar py-1.5 text-worktree-sidebar-foreground">
      <WorktreeCard
        worktree={makeWorktree(seed, now)}
        repo={FIXTURE_REPO}
        isActive
        contentIndent={20}
        flushSurface
        nativeDragEnabled={false}
      />
    </div>
  )
}

export const titleless = defineFixture({ width: 320, setup, render: () => <Card /> })
export const restored = defineFixture({
  width: 320,
  setup: () => setup(false, true),
  render: () => <Card />
})
export const exited = defineFixture({
  width: 320,
  setup: () => setup(true),
  render: () => <Card />
})
