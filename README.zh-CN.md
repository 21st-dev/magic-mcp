<p align="center">
  <a href="https://21st.dev"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/logo-dark.svg"><img src="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/logo-light.svg" height="32" alt="21st"></picture></a>
</p>

<p align="center">
  <a href="https://21st.dev"><img src="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/marks.png" width="152" alt=""></a>
</p>

<p align="center">[English](README.md) · 简体中文</p>

<h1 align="center">Magic MCP 现在是 21st MCP</h1>

<p align="center"><strong>赋予你的智能体品味</strong></p>

<p align="center">
  你的智能体可以查找带有代码的真实界面，展示可选方案，并检查它生成的 UI。
</p>

<p align="center">
  <a href="https://21st.dev">打开 21st</a> ·
  <a href="https://21st.dev/docs">文档</a> ·
  <a href="https://x.com/i/chat/group_join/g2131617220790821258/8G9mRT8ILp">X 社区</a> ·
  <a href="https://21st.dev/mcp/support">支持</a>
</p>
<p>
  <a href="https://21st.dev/docs/inspiration">
    <picture>
      <source media="(max-width: 600px)" srcset="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/inspiration-phone.webp">
      <img src="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/inspiration.webp" width="100%" alt="在 21st 中搜索“发送邀请”并选择一个结果保存到 Personal Taste。">
    </picture>
  </a>
</p>
Magic MCP 服务器（`@21st-dev/magic`）已经由统一的 **21st MCP** 取代。统一版本通过 **21st CLI** 安装，设置入口位于 [21st.dev/mcp](https://21st.dev/mcp)。本软件包仍作为轻量兼容代理发布，因此旧配置仍然可以继续使用。

## 安装 21st MCP（推荐）

```bash
npx -y @21st-dev/cli@latest setup
```

一条命令即可连接 Cursor、Claude Code、Codex 和 VS Code，并添加画布与 Taste。
<p>
  <a href="https://21st.dev/docs/canvas">
    <picture>
      <source media="(max-width: 600px)" srcset="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/iteration-phone.webp">
      <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/iteration.webp">
      <img src="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/iteration-loop.webp" width="100%" alt="画布上并排显示两个启动页方案。第二个方案的评论要求缩小标题，随后出现了版本 2。">
    </picture>
  </a>
</p>

也可以手动添加服务器。它是一个标准的 HTTP MCP 服务器：

```json
{
  "mcpServers": {
    "21st": {
      "url": "https://21st.dev/api/mcp"
    }
  }
}
```

客户端首次使用时会打开 21st.dev 登录页面（OAuth）。如果你的客户端不支持 OAuth，可以改为在配置中添加 `"headers": { "x-api-key": "YOUR_21ST_API_KEY" }`。

在 [21st.dev/mcp](https://21st.dev/mcp) 获取 API key。

> **旧 Magic API key 已重置。** 旧 Magic 控制台签发的 key 已无法在任何位置使用。请从 [21st.dev/mcp](https://21st.dev/mcp) 生成新的 key。

## 这个软件包现在的功能（v0.2.0+）

`npx -y @21st-dev/magic@latest API_KEY="..."` 仍然可用。从 v0.2.0 开始，它是一个小型 stdio 代理，会将每条 MCP 消息转发到 21st MCP 服务器。引用 `mcp.json` 中 `@21st-dev/magic` 的旧配置仍然有效，但现在会连接到同一个 21st MCP 服务器，并使用已认证账户可用的工具。

API key 支持所有历史形式，包括位置参数 `API_KEY="..."`、`--API_KEY=...`、`/API_KEY:...`、`-API_KEY ...`，以及 `TWENTY_FIRST_API_KEY` / `API_KEY_21ST` 环境变量。

## 注册表

`server.json` 会镜像官方 `dev.21st/mcp` 注册表条目。注册表版本与此兼容软件包的版本相互独立。

## 旧工具名 → 新工具名

21st MCP 仍然接受旧版 Magic 工具名并进行转换，因此记得旧名称的智能体仍可继续工作。建议使用新名称：

| 旧版 Magic 工具 | 21st MCP 工具 |
| --- | --- |
| `21st_magic_component_inspiration` | `find` |
| `logo_search` | 使用 `logo` 类型的 `find`（每次调用一个查询） |

对于拥有 21st AI 的账户，builder 和 refiner 名称仍然可用。服务器还会读取你在 21st.dev 中保存的 Taste，并提供书签、团队库、发布、视频和 UI 检查功能。连接后调用 `tools/list` 查看主要工具，调用 `more` 查看其余工具。

## 作为插件安装

此仓库也打包为一个智能体插件，包含 21st MCP 服务器和四项技能（查找、展示、绘制并检查 UI、发布、设计同步、视频）。你无需等待任何商店，直接从本仓库添加即可：

```bash
# Claude Code
/plugin install 21st --marketplace 21st-dev/magic-mcp

# Grok Build
grok plugin marketplace add 21st-dev/magic-mcp && grok plugin install 21st --trust
# Codex CLI
codex plugin marketplace add 21st-dev/magic-mcp    # 然后从 /plugins 安装“21st”
```

无需粘贴 API key。首次使用时客户端会打开 21st.dev 登录页面，你批准后即可连接。商店中的条目如下：

- **Cursor**：从 [Cursor Marketplace](https://cursor.com/marketplace) 安装“21st”，并在 Cursor 提示时登录。
- **Claude Code**：仓库包含 `.claude-plugin/` 清单。可以从列出本仓库的任意市场使用 `/plugin install` 安装，也可以使用 `claude --plugin-dir .` 在本地加载。

不支持 OAuth 的客户端仍然可以手动添加服务器，并在配置中使用 `x-api-key` 请求头（可在 [21st.dev/mcp](https://21st.dev/mcp) 免费获取 key）。

## 链接

- 21st MCP 设置与 API keys：https://21st.dev/mcp
- npm 上的 21st CLI：https://www.npmjs.com/package/@21st-dev/cli
- 21st，查找并发布界面：https://21st.dev

## 常见问题

**为什么旧的 Magic MCP 不再工作？**

Magic 后端（`magic.21st.dev`）已经被统一的 21st MCP 取代，所有旧 API key 也已出于安全原因重置。请从 [21st.dev/mcp](https://21st.dev/mcp) 更新为新的 key。现有的 `@21st-dev/magic` 配置随后仍会通过这个兼容代理工作，不过我们建议切换到 `npx -y @21st-dev/cli@latest setup`。

**`/ui` 还存在吗？**

请使用自然语言，让你的智能体在 21st 上查找组件，或在 21st 画布上绘制界面。旧的 `/ui` 和 `/21` 触发短语只是旧工具描述中的约定，并不是协议的一部分。
