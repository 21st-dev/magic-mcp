# Magic MCP Server Installation Guide (now the 21st MCP)

This guide is for AI agents installing the 21st MCP (formerly "Magic MCP").

**Magic MCP has been replaced by the unified 21st MCP.** Do not install `@21st-dev/magic` for new setups — it is only a compatibility proxy. Install the 21st MCP directly:

## Recommended installation

```bash
npx -y @21st-dev/cli@latest setup
```

Or add the HTTP server manually to the client's MCP config:

```json
{
  "mcpServers": {
    "21st": {
      "url": "https://21st.dev/api/mcp"
    }
  }
}
```

The client opens a 21st.dev sign-in page on first use (OAuth). If your client has no OAuth support, add `"headers": { "x-api-key": "YOUR_21ST_API_KEY" }` to the entry instead.

For clients that only support stdio servers, the compatibility proxy works:

```json
{
  "mcpServers": {
    "21st": {
      "command": "npx",
      "args": ["-y", "@21st-dev/magic@latest"],
      "env": { "API_KEY_21ST": "YOUR_21ST_API_KEY" }
    }
  }
}
```

## API key

Get a key at https://21st.dev/mcp. Old Magic keys (from the retired Magic console) were reset and no longer work.

## Tool names

The main tools are `find`, `show`, `create`, `check`, `taste_recall`, `taste_learn` and `more`. Call `tools/list` for the
list and `more {query}` for the rest. Old Magic tool names are still accepted.
