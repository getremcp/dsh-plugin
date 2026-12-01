# ReMCP for DeepSeek Harness

[![npm](https://img.shields.io/npm/v/@remcp/dsh-plugin?color=cb3837)](https://www.npmjs.com/package/@remcp/dsh-plugin)
[![CI](https://github.com/getremcp/dsh-plugin/actions/workflows/ci.yml/badge.svg)](https://github.com/getremcp/dsh-plugin/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Connect [ReMCP](https://remcp.site) to DeepSeek Harness with OAuth, then operate the macOS, Windows, and Linux computers you explicitly pair: files, terminal, desktop UI, browser automation, diagnostics, and documents.

## Quick start

```sh
dsh plugin --profile web add @remcp/dsh-plugin
```

Replace `web` with your profile name if it differs. Then open **Plugins** in DeepSeek Harness, start the ReMCP sign-in in the MCP account panel, and approve the requested scopes.

Prefer the in-app marketplace? ReMCP is also a card in the **MCP Connector** catalog.

## Requirements

- DeepSeek Harness `0.2.3` or newer, where the MCP manager supports OAuth entries.
- A ReMCP account with at least one paired computer whose agent is online.

## How it connects

| Setting | Value |
|---|---|
| Server name | `remcp` |
| Transport | Streamable HTTP |
| Endpoint | `https://remcp.site/mcp` |
| Authorization | OAuth 2.1 + PKCE (S256), dynamic client registration |
| Stored secret | credential key `mcp-client/remcp` only |

Nothing is registered twice: if a `remcp` server already exists, for example from the MCP Connector marketplace, the plugin stays inactive instead of creating a duplicate.

## Limits

- A device answers only while its agent is online and its pairing is enabled.
- Tools and permissions follow that device's configuration and the scopes you approve.
- Write, delete, and terminal actions change device state; confirm the target first.

## Links

- Website and documentation: <https://remcp.site> · <https://remcp.site/docs>
- Source: <https://github.com/getremcp/dsh-plugin>
- Docsy plugin: <https://github.com/getremcp/dsh-docsy>
- Issues: <https://github.com/getremcp/dsh-plugin/issues>
- Support: <https://remcp.site/support>

## Releasing

See [RELEASING.md](RELEASING.md). Releases are published by GitHub Actions with npm trusted publishing and provenance.

## License

MIT
