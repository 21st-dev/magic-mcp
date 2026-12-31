<p align="center">
  <a href="https://21st.dev"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/logo-dark.svg"><img src="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/logo-light.svg" height="32" alt="21st"></picture></a>
</p>

<p align="center">
  <a href="https://21st.dev"><img src="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/marks.png" width="152" alt=""></a>
</p>

<h1 align="center">Magic MCP is now the 21st MCP</h1>

<p align="center"><strong>Give your agent taste</strong></p>

<p align="center">
  Your agent finds real interfaces with their code, shows you options
  and checks the UI it wrote.
</p>

<p align="center">
  <a href="https://21st.dev">Open 21st</a> ·
  <a href="https://21st.dev/docs">Docs</a> ·
  <a href="https://x.com/i/chat/group_join/g2131617220790821258/8G9mRT8ILp">Community on X</a> ·
  <a href="https://21st.dev/mcp/support">Support</a>
</p>

<p>
  <a href="https://21st.dev/docs/inspiration">
    <picture>
      <source media="(max-width: 600px)" srcset="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/inspiration-phone.webp">
      <img src="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/inspiration.webp" width="100%" alt="Searching 21st for the moment “Send invitations”. One result is picked and saved to Personal Taste.">
    </picture>
  </a>
</p>

The Magic MCP server (`@21st-dev/magic`) has been replaced by the unified **21st MCP**, installed with the **21st CLI**. Setup is at [21st.dev/mcp](https://21st.dev/mcp). This package remains published as a thin compatibility proxy so old configs keep working.

## Install the 21st MCP (recommended)

```bash
npx -y @21st-dev/cli@latest setup
```

One command connects Cursor, Claude Code, Codex and VS Code, and adds canvases and Taste.

<p>
  <a href="https://21st.dev/docs/canvas">
    <picture>
      <source media="(max-width: 600px)" srcset="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/iteration-phone.webp">
      <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/iteration.webp">
      <img src="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/iteration-loop.webp" width="100%" alt="Two directions of a launch page side by side on a canvas. A comment on the second one asks for a smaller headline, and version 2 follows.">
    </picture>
  </a>
</p>

Or add the server by hand. It is a plain HTTP MCP server:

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

Get an API key at [21st.dev/mcp](https://21st.dev/mcp).

> **Old Magic API keys were reset.** Keys issued by the old Magic console no longer work anywhere. Generate a fresh key at [21st.dev/mcp](https://21st.dev/mcp).

## What this package does now (v0.2.0+)

`npx -y @21st-dev/magic@latest API_KEY="..."` still works: since v0.2.0 it is a small stdio proxy that forwards every MCP message to the 21st MCP server. Existing `mcp.json` entries that reference `@21st-dev/magic` keep working, but they now speak to the same server as the 21st CLI, with the tools available to the authenticated account.

The API key is accepted in all the historical forms: positional `API_KEY="..."`, `--API_KEY=...`, `/API_KEY:...`, `-API_KEY ...`, or the `TWENTY_FIRST_API_KEY` / `API_KEY_21ST` environment variables.

A key passed on the command line is redacted from the process table at start-up. On Linux the command line is readable by every local user before that, so prefer `TWENTY_FIRST_API_KEY` or `API_KEY_21ST` for new configs.

## Registry

`server.json` mirrors the official `dev.21st/mcp` registry listing. The registry
version is independent of this compatibility package version.

## Old tool names → new tool names

The 21st MCP still accepts the legacy Magic tool names and translates them, so agents that remember the old names keep working. Prefer the new names:

| Legacy Magic tool | 21st MCP tool |
| --- | --- |
| `21st_magic_component_inspiration` | `find` |
| `logo_search` | `find` with type `logo` (one query per call) |

The builder and refiner names still answer for accounts that have 21st AI. The server also reads the Taste you saved on 21st.dev, and has bookmarks, team libraries, publishing, videos and a UI check. Connect and call `tools/list` to see the main tools, and `more` for the rest.

## Install as a plugin

This repository is also packaged as an agent plugin: the 21st MCP server plus four skills (find, show, draw and check UI, publish, design sync, video). You don't need to wait for any store, because this repo is a marketplace. Add it directly:

```bash
# Claude Code
/plugin install 21st --marketplace 21st-dev/magic-mcp

# Grok Build
grok plugin marketplace add 21st-dev/magic-mcp && grok plugin install 21st --trust

# Codex CLI
codex plugin marketplace add 21st-dev/magic-mcp    # then install "21st" from /plugins
```

No API key to paste: on first use the client opens a 21st.dev sign-in page, you approve it, and it connects.

Store listings:

- **Cursor**: install "21st" from the [Cursor Marketplace](https://cursor.com/marketplace) and sign in when Cursor asks.
- **Claude Code**: the repo carries a `.claude-plugin/` manifest: `/plugin install` it from any marketplace that lists this repo, or load locally with `claude --plugin-dir .`.

A client without OAuth support can still connect by adding the server by hand with an `x-api-key` header (free key at [21st.dev/mcp](https://21st.dev/mcp)).

## Links

- 21st MCP setup & API keys: https://21st.dev/mcp
- 21st CLI on npm: https://www.npmjs.com/package/@21st-dev/cli
- 21st, find and publish interfaces: https://21st.dev

## FAQ

**Why did my old Magic MCP stop working?**
The Magic backend (`magic.21st.dev`) was superseded by the unified 21st MCP, and all old API keys were reset for security. Update to a fresh key from [21st.dev/mcp](https://21st.dev/mcp). Your existing `@21st-dev/magic` config will then work again through this compatibility proxy, though we recommend switching to `npx -y @21st-dev/cli@latest setup`.

**Is `/ui` still a thing?**
Use natural language: ask your agent to find components on 21st, or to draw a screen on a 21st canvas. The old `/ui`, `/21` trigger phrases were a convention of the legacy tools' descriptions, not the protocol.
