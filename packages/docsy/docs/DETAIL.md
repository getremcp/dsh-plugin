# Docsy for DeepSeek Harness

Docsy gives the agent a version-aware developer documentation index with links back to the original publisher pages and pinned source files.

## What it adds

Five read-only MCP tools named `mcp__docsy__*`:

| Tool | Use it for |
|---|---|
| `resolve-library-id` | Match a framework, package, or SDK name to its documentation ID |
| `list-library-versions` | See which releases are indexed for a library |
| `query-docs` | Read focused excerpts with source links for one library and version |
| `search` | Search the public documentation index |
| `fetch` | Open a returned result by ID or a verified publisher page |

## Connection

The plugin registers `https://docsy.remcp.site/mcp/public` over Streamable HTTP. This public evaluator needs no account, API key, or OAuth grant.

## Limits

- The public endpoint is rate limited to 20 MCP HTTP requests per minute per IP.
- It serves the public documentation corpus only; private libraries and account policies are unavailable.
- Answers cite sources and are not a substitute for reading the linked upstream page.
- If another DSH connector already manages a `docsy` server, this plugin stays inactive instead of creating a duplicate.
