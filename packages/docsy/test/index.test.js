import assert from 'node:assert/strict'
import test from 'node:test'

import { apply, serverEntry, SERVER_NAME, SERVER_URL } from '../index.js'

function fakeContext(names = []) {
  const registered = []
  return {
    ctx: {
      mcpManager: {
        list: () => names.map((name) => ({ name })),
        register: (name, entry) => registered.push({ name, entry }),
      },
    },
    registered,
  }
}

test('entry points at the anonymous public endpoint', () => {
  const entry = serverEntry()
  assert.equal(entry.url, SERVER_URL)
  assert.equal(entry.transport, 'streamable-http')
  assert.equal('oauth' in entry, false)
  assert.equal('headers' in entry, false)
})

test('registers one server when none exists', () => {
  const { ctx, registered } = fakeContext()
  assert.equal(apply(ctx), 'registered')
  assert.equal(registered[0].name, SERVER_NAME)
})

test('does not duplicate a server already present', () => {
  const { ctx, registered } = fakeContext(['docsy'])
  assert.equal(apply(ctx), 'present')
  assert.equal(registered.length, 0)
})
