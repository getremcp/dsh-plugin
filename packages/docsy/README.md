# Docsy for DeepSeek Harness

A DeepSeek Harness plugin that connects the public Docsy MCP endpoint, so the agent can read version-specific developer documentation with source links.

## Install

```sh
dsh plugin --profile <profile> add @remcp/dsh-docsy
```

## Behavior

- Registers one server named `docsy` pointing at `https://docsy.remcp.site/mcp/public`.
- Uses the anonymous public endpoint: no account, API key, or OAuth grant.
- Does nothing when a `docsy` server already exists, for example from the MCP Connector marketplace.

## Tools

`resolve-library-id`, `list-library-versions`, `query-docs`, `search`, and `fetch`.

## Limits

20 MCP HTTP requests per minute per IP; public documentation corpus only.

## Links

- Website: <https://docsy.remcp.site>
- SDK and CLI: <https://github.com/getremcp/docsy>
- Source: <https://github.com/getremcp/dsh-plugin>

## License

MIT
