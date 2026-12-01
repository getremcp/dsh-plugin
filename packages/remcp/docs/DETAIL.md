# ReMCP for DeepSeek Harness

ReMCP connects DeepSeek Harness to the computers you explicitly pair. Each computer runs a small outbound agent, so no inbound port, tunnel, or VPN is required.

## What it adds

After authorization the agent can use the `mcp__remcp__*` tools on paired devices:

- Read and write files inside the allowed roots.
- Start and inspect terminal processes.
- Inspect desktop windows and controls through native accessibility, and capture screenshots when that capability is granted.
- Navigate browser tabs through the DevTools protocol.
- Read system information, network state, services, and recent logs.
- Open, convert, and annotate documents, PDFs, and spreadsheets.

## Connect

1. Sign in at <https://remcp.site> and pair a computer.
2. Open the MCP account panel in DeepSeek Harness and start the ReMCP authorization.
3. Approve the requested scopes for your account.

The entry is registered as `https://remcp.site/mcp` over Streamable HTTP with OAuth 2.1, PKCE (S256), and dynamic client registration. Only a credential key is stored in the configuration; tokens live in the Harness credential store.

## Requirements

- DeepSeek Harness 0.2.3-alpha.3 or newer, where the MCP manager supports OAuth entries.
- A ReMCP account and at least one paired computer whose agent is online.

## Limits

- The device answers only while its agent is online and its pairing is enabled.
- Tools and permissions depend on that device's configuration and the scopes you approve.
- Write, delete, and terminal actions change device state; confirm the target first.
- If the MCP Connector marketplace already manages a `remcp` server, this plugin stays inactive instead of creating a duplicate.
