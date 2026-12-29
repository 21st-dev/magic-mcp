<p align="center">
  <a href="https://21st.dev"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/logo-dark.svg"><img src="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/logo-light.svg" height="32" alt="21st"></picture></a>
</p>


<p align="center">
  <a href="https://21st.dev"><img src="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/marks.png" width="152" alt=""></a>
</p>

<p align="center">[English](README.md) · [简体中文](README.zh-CN.md)</p>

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
