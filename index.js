/**
 * Register the hosted ReMCP server with DeepSeek Harness.
 *
 * The MCP Connector marketplace owns a `remcp` entry when its registry card is
 * installed, so this plugin never registers a second server under that name.
 * OAuth is delegated to the Harness MCP manager: the entry stores only a
 * credential key, and authorization runs in the browser through the manager.
 */

export const name = 'remcp-connector'

export const inject = ['mcpManager']

export const SERVER_NAME = 'remcp'
export const SERVER_URL = 'https://remcp.site/mcp'
export const CREDENTIAL_KEY = 'mcp-client/remcp'

/**
 * Build the manager entry. Kept pure so the shape is testable without a Host.
 * @returns {Record<string, unknown>}
 */
export function serverEntry() {
  return {
    transport: 'streamable-http',
    url: SERVER_URL,
    oauth: { credentialKey: CREDENTIAL_KEY },
    startupTimeoutMs: 30_000,
    failOnStartupError: false,
  }
}

/**
 * @param {{ mcpManager: { list(): Array<{ name: string }>, register(name: string, entry: object): unknown }, logger?: { warn?: (message: string) => void } }} ctx
 * @returns {'registered' | 'present' | 'unsupported'}
 */
export function apply(ctx) {
  const manager = ctx.mcpManager
  const present = manager.list().some((server) => server.name === SERVER_NAME)
  if (present) return 'present'

  try {
    manager.register(SERVER_NAME, serverEntry())
    return 'registered'
  } catch (error) {
    // Harness builds before native OAuth support reject the `oauth` field.
    // Leave the profile intact and let the MCP Connector marketplace handle it.
    ctx.logger?.warn?.(`remcp: this Harness build cannot register an OAuth server: ${error instanceof Error ? error.message : String(error)}`)
    return 'unsupported'
  }
}
