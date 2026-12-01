import assert from 'node:assert/strict'
import test from 'node:test'

import { apply, serverEntry, SERVER_NAME, SERVER_URL, CREDENTIAL_KEY } from '../index.js'

function fakeContext(names = []) {
  const registered = []
  const warnings = []
  return {
    ctx: {
      mcpManager: {
        list: () => names.map((name) => ({ name })),
        register: (name, entry) => registered.push({ name, entry }),
      },
      logger: { warn: (message) => warnings.push(message) },
    },
    registered,
    warnings,
  }
}

test('entry points at the hosted ReMCP endpoint with OAuth', () => {
  const entry = serverEntry()
  assert.equal(entry.url, SERVER_URL)
  assert.equal(entry.transport, 'streamable-http')
  assert.deepEqual(entry.oauth, { credentialKey: CREDENTIAL_KEY })
  assert.equal(entry.failOnStartupError, false)
})

test('registers one server when none exists', () => {
  const { ctx, registered } = fakeContext()
  assert.equal(apply(ctx), 'registered')
  assert.equal(registered.length, 1)
  assert.equal(registered[0].name, SERVER_NAME)
  assert.equal(registered[0].entry.url, SERVER_URL)
})

test('does not duplicate a server already present', () => {
  const { ctx, registered } = fakeContext(['remcp'])
  assert.equal(apply(ctx), 'present')
  assert.equal(registered.length, 0)
})

test('falls back with a warning when the build rejects OAuth entries', () => {
  const { ctx, registered, warnings } = fakeContext()
  ctx.mcpManager.register = () => {
    throw new Error('unknown field oauth')
  }
  assert.equal(apply(ctx), 'unsupported')
  assert.equal(registered.length, 0)
  assert.match(warnings[0], /cannot register an OAuth server/)
})
