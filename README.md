# ReMCP plugins for DeepSeek Harness

DeepSeek Harness bundles that connect [ReMCP](https://remcp.site) and [Docsy](https://docsy.remcp.site) without hand-writing an MCP URL.

| Package | Server | Auth | Harness |
|---|---|---|---|
| `@remcp/dsh-plugin` (repository root) | `https://remcp.site/mcp` | OAuth 2.1 + PKCE via the MCP manager | `>=0.2.3-alpha.3` |
| [`@remcp/dsh-docsy`](packages/docsy) | `https://docsy.remcp.site/mcp/public` | none (public evaluator) | `>=0.2.0` |

Both plugins register their server through `ctx.mcpManager` and stay inactive when a server with the same name already exists, so they never fight the MCP Connector marketplace for a `remcp` or `docsy` entry.

## Install

```sh
dsh plugin --profile web add @remcp/dsh-plugin
dsh plugin --profile web add @remcp/dsh-docsy
```

Replace `web` with your profile name when it differs.

## Develop

```sh
npm test
```

Node.js 22 or newer. The ReMCP plugin lives at the repository root; Docsy is published from `packages/docsy`.

## Links

- ReMCP: <https://remcp.site> · <https://remcp.site/docs>
- Docsy: <https://docsy.remcp.site>
- Issues: <https://github.com/getremcp/dsh-plugin/issues>

## License

MIT
