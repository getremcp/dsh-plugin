/**
 * Register the public Docsy MCP server with DeepSeek Harness.
 *
 * Docsy has two endpoints: the canonical `/mcp/registry` route requires an
 * account OAuth grant, and `/mcp/public` exposes the same five read-only tools
 * anonymously. This plugin uses the public route, so it needs no credentials.
 */

export const name = 'docsy-connector'

export const inject = ['mcpManager']

export const SERVER_NAME = 'docsy'
export const SERVER_URL = 'https://docsy.remcp.site/mcp/public'

/**
 * Build the manager entry.
 * @returns {Record<string, unknown>}
 */
export function serverEntry() {
  return {
    transport: 'streamable-http',
    url: SERVER_URL,
    startupTimeoutMs: 30_000,
    failOnStartupError: false,
  }
}

/**
 * @param {{ mcpManager: { list(): Array<{ name: string }>, register(name: string, entry: object): unknown } }} ctx
 * @returns {'registered' | 'present'}
 */
export function apply(ctx) {
  const manager = ctx.mcpManager
  if (manager.list().some((server) => server.name === SERVER_NAME)) return 'present'
  manager.register(SERVER_NAME, serverEntry())
  return 'registered'
}
