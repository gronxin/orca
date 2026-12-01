import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { expect, it } from 'vitest'
import { createDoubaoAcpConnection } from './doubao-acp-connection'

it('requires a confirmed permission change when restoring a bypassed session', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'orca-doubao-mode-'))
  const script = join(dir, 'agent.cjs')
  await writeFile(
    script,
    `const { createInterface } = require('node:readline')
const send = (frame) => process.stdout.write(JSON.stringify({ jsonrpc: '2.0', ...frame }) + '\\n')
createInterface({ input: process.stdin }).on('line', (line) => {
  const frame = JSON.parse(line)
  let result = {}
  if (frame.method === 'initialize') {
    result = { protocolVersion: 1, agentCapabilities: { loadSession: true } }
  } else if (frame.method === 'session/load') {
    result = { modes: { currentModeId: 'bypass_permissions', availableModes: [
      { id: 'default', name: 'Default' }, { id: 'bypass_permissions', name: 'Bypass approvals' }
    ] }, configOptions: [] }
  } else if (frame.method === 'session/set_mode' && frame.params.modeId === 'default') {
    send({ method: 'session/update', params: { sessionId: 'saved', update: {
      sessionUpdate: 'current_mode_update', currentModeId: 'default'
    } } })
  } else if (frame.method !== 'session/set_mode') {
    send({ id: frame.id, error: { code: -32601, message: 'Method not found' } })
    return
  }
  send({ id: frame.id, result })
})
`
  )
  const connection = createDoubaoAcpConnection({
    command: process.execPath,
    args: [script],
    cwd: dir
  })
  try {
    const started = await connection.start({ cwd: dir, mcpServers: [], sessionId: 'saved' })
    expect(started.response.configOptions?.find(({ id }) => id === 'mode')?.currentValue).toBe(
      'bypass_permissions'
    )
    const confirmed = await connection.setConfigOption('mode', 'default')
    expect(confirmed.configOptions.find(({ id }) => id === 'mode')?.currentValue).toBe('default')
    await expect(connection.setConfigOption('mode', 'bypass_permissions')).rejects.toThrow(
      'Doubao did not confirm the requested session mode'
    )
  } finally {
    await connection.close()
    await rm(dir, { recursive: true, force: true })
  }
})
