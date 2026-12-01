import {
  FileText,
  GitBranch,
  MessageSquare,
  Paperclip,
  Settings,
  Terminal,
  ArrowUp
} from 'lucide-react'
import { useLayoutEffect, type ReactNode } from 'react'
import theme from '../../../../../../examples/plugins/encore/themes/dark.json'
import { parsePluginAppThemeArtifact } from '../../../../../shared/plugins/artifacts/plugin-theme-artifact'
import { getDefaultSettings } from '../../../../../shared/orca-profiles/constants'
import { defineFixture } from '../../../component-fixtures/component-fixture'
import type { AppState } from '../../../store/types'
import {
  applyDocumentTheme,
  applyPluginAppTheme
} from '../../../app-shell/appearance/document-theme'
import { makeRepo, makeWorktree } from '../../worktree-jump/worktree-jump-palette-test-fixtures'
import WorktreeCard from '../workspace-card/surface/WorktreeCard'
import { EncoreSidebarSignature } from './EncoreSidebarSignature'
import { MessageRow } from '../../native-chat/messages/rows/NativeChatMessageRow'
import { NativeChatCardFrame } from '../../native-chat/NativeChatCardFrame'
import { Button } from '../../ui/button'
import { SecuritySurface } from '../../ui/security-surface'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../../ui/dialog'
import '../../native-chat/appearance/native-chat-appearance.css'

const repo = makeRepo()
const active = makeWorktree('encore-active', 'pollock')
const idle = makeWorktree('encore-idle', 'fix/remote-session')
const palette = parsePluginAppThemeArtifact(JSON.stringify(theme))

function EncoreTheme({
  children,
  reducedEffects = false
}: {
  children: ReactNode
  reducedEffects?: boolean
}): React.JSX.Element {
  useLayoutEffect(() => {
    const root = document.documentElement
    const wasDark = root.classList.contains('dark')
    const hadReducedEffects = root.hasAttribute('data-reduce-effects')
    root.toggleAttribute('data-reduce-effects', reducedEffects)
    applyDocumentTheme('dark', { disableTransitions: false })
    applyPluginAppTheme(
      { ...palette, id: 'plugin:local.encore/encore-dark', revision: 'fixture' },
      { storage: null }
    )
    return () => {
      applyPluginAppTheme(null, { storage: null })
      applyDocumentTheme(wasDark ? 'dark' : 'light', { disableTransitions: false })
      root.toggleAttribute('data-reduce-effects', hadReducedEffects)
    }
  }, [reducedEffects])
  return <>{children}</>
}

function Workbench({ narrow = false }: { narrow?: boolean }): React.JSX.Element {
  return (
    <div className="bg-background text-foreground">
      <div className="titlebar px-4 font-semibold">Orca / Encore · 安可</div>
      <div className={narrow ? 'flex flex-col' : 'grid grid-cols-[240px_minmax(0,1fr)_260px]'}>
        {!narrow && (
          <aside data-sidebar-content-shell="" className="flex flex-col bg-worktree-sidebar p-3">
            <div className="mb-4 text-xs text-muted-foreground">项目 / orca</div>
            <WorktreeCard worktree={active} repo={repo} isActive nativeDragEnabled={false} />
            <WorktreeCard worktree={idle} repo={repo} isActive={false} nativeDragEnabled={false} />
            <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
              <FileText className="size-4" /> 设计素材 · 文件夹工作区
            </div>
            <div className="mt-6 text-xs text-muted-foreground">远程主机 / dev-server · SSH</div>
            <div className="mt-auto pt-6">
              <EncoreSidebarSignature />
              <div className="flex items-center gap-2 border-t pt-3 text-xs">
                <Settings className="size-4" /> 设置
              </div>
            </div>
          </aside>
        )}
        <main className="min-w-0 border-x">
          <div className="flex h-10 border-b bg-card text-xs">
            <div
              data-active="true"
              className="flex items-center gap-2 border-b-2 border-theme-accent bg-tab-active px-4 text-tab-active-foreground"
            >
              <MessageSquare className="size-4" /> 界面风格探索
            </div>
            <div className="flex items-center gap-2 px-4 text-muted-foreground">
              <Terminal className="size-4" /> 终端
            </div>
          </div>
          <div
            data-native-chat-root=""
            className="native-chat-appearance flex min-h-[640px] flex-col bg-chat-pane p-6"
          >
            <div className="mb-6 text-xs text-chat-foreground-faint">
              TRAE · Agent 对话 · 示例内容
            </div>
            <MessageRow
              message={{
                id: 'encore-user',
                role: 'user',
                timestamp: 0,
                source: 'transcript',
                blocks: [{ type: 'text', text: '让 Orca 拥有重金属 KTV 风格，炫酷一点。' }]
              }}
              expandSignal={false}
              onScrollMessageToTop={() => {}}
            />
            <div className="mt-6">
              <MessageRow
                agentName="TRAE"
                message={{
                  id: 'encore-assistant',
                  role: 'assistant',
                  timestamp: 0,
                  source: 'transcript',
                  blocks: [
                    {
                      type: 'text',
                      text: '镜面铬金、玫红与电紫灯带，为工作台带来更鲜明的舞台气氛。工作区、对话和代码视图沿用熟悉的操作方式。'
                    }
                  ]
                }}
                expandSignal={false}
                onScrollMessageToTop={() => {}}
              />
            </div>
            <div className="mt-6">
              <NativeChatCardFrame heading="视觉方向" title="Encore · 安可主舞台">
                <p className="text-sm">金属高光顶栏、霓虹选中态、舞台光束与声浪装饰。</p>
              </NativeChatCardFrame>
            </div>
            <div className="native-chat-composer-card mt-auto rounded-xl border bg-chat-composer-surface p-3">
              <div className="mb-6 text-sm text-chat-foreground-faint">继续描述你的想法…</div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs">
                  <Paperclip className="size-4" /> TRAE
                </div>
                <Button size="icon-sm" aria-label="发送">
                  <ArrowUp className="size-4" />
                </Button>
              </div>
            </div>
          </div>
        </main>
        {!narrow && (
          <aside className="bg-editor-surface p-4">
            <div className="mb-6 flex items-center gap-2 text-xs">
              <GitBranch className="size-4" /> 工作区变更 · 示例内容
            </div>
            <div className="mb-6 text-xs">
              <span style={{ color: 'var(--diff-added)' }}>+48</span> /{' '}
              <span style={{ color: 'var(--diff-removed)' }}>−12</span>
            </div>
            {['theme.css', 'Workspace.tsx', 'appearance.md'].map((name) => (
              <div key={name} className="mb-4 flex items-center gap-2 font-mono text-xs">
                <FileText className="size-4" /> {name}
              </div>
            ))}
          </aside>
        )}
      </div>
    </div>
  )
}

const store: Partial<AppState> = {
  settings: {
    ...getDefaultSettings('/home/fixture'),
    theme: 'dark' as const,
    experimentalNewWorktreeCardStyle: true
  },
  repos: [repo],
  worktreesByRepo: { [repo.id]: [active, idle] },
  worktreeCardProperties: ['branch']
}

export const desktop = defineFixture({
  width: 1280,
  store,
  render: () => (
    <EncoreTheme>
      <Workbench />
    </EncoreTheme>
  )
})
export const narrow = defineFixture({
  width: 390,
  store,
  render: () => (
    <EncoreTheme>
      <Workbench narrow />
    </EncoreTheme>
  )
})
export const reducedEffects = defineFixture({
  width: 1280,
  store,
  render: () => (
    <EncoreTheme reducedEffects>
      <Workbench />
    </EncoreTheme>
  )
})
export const security = defineFixture({
  width: 760,
  render: () => (
    <EncoreTheme>
      <div className="space-y-4 bg-background p-6">
        <SecuritySurface>
          <div className="rounded-xl border bg-card p-4 text-foreground">
            <div className="native-chat-composer-card">授权提示使用 Orca 原生样式</div>
            <div className="titlebar">Host-owned security surface</div>
            <Button>允许一次</Button>
          </div>
        </SecuritySurface>
        <Dialog open>
          <DialogContent surface="security">
            <DialogTitle>信任此工作区？</DialogTitle>
            <DialogDescription>此示例用于检查安全提示的对比度与焦点。</DialogDescription>
            <Button>信任工作区</Button>
          </DialogContent>
        </Dialog>
      </div>
    </EncoreTheme>
  )
})
