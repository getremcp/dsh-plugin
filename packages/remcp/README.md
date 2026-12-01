# ReMCP for DeepSeek Harness

A DeepSeek Harness plugin that registers the hosted ReMCP MCP server with OAuth, so the agent can operate the Windows, macOS, and Linux computers you explicitly pair.

## Install

```sh
dsh plugin --profile <profile> add @remcp/dsh-plugin
```

Or open **Plugins** in DeepSeek Harness and add the package, then authorize ReMCP in the MCP account panel.

## Behavior

- Registers one server named `remcp` pointing at `https://remcp.site/mcp`.
- Stores only the credential key `mcp-client/remcp`; OAuth tokens stay in the Harness credential store.
- Does nothing when a `remcp` server already exists, for example from the MCP Connector marketplace.
- On Harness builds without native OAuth support the plugin logs a warning instead of failing activation.

## Requirements

DeepSeek Harness `0.2.3-alpha.3` or newer. The configuration entry needs the `mcp-manager`, credentials, and web server services that the Web and Desktop profiles provide.

## Links

- Website and documentation: <https://remcp.site> and <https://remcp.site/docs>
- Source: <https://github.com/getremcp/dsh-plugin>
- Support: <https://remcp.site/support>

## License

MIT
