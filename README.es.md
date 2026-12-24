<p align="center">
  <a href="README.md">English</a> · <a href="README.es.md"><strong>Español</strong></a>
</p>

<p align="center">
  <a href="https://21st.dev"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/logo-dark.svg"><img src="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/logo-light.svg" height="32" alt="21st"></picture></a>
</p>

<p align="center">
  <a href="https://21st.dev"><img src="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/marks.png" width="152" alt=""></a>
</p>

<h1 align="center">Magic MCP ahora es el MCP de 21st</h1>

<p align="center"><strong>Dale buen gusto a tu agente</strong></p>

<p align="center">
  Tu agente encuentra interfaces reales con su código, te muestra opciones
  y comprueba la UI que escribió.
</p>

<p align="center">
  <a href="https://21st.dev">Abrir 21st</a> ·
  <a href="https://21st.dev/docs">Documentación</a> ·
  <a href="https://x.com/i/chat/group_join/g2131617220790821258/8G9mRT8ILp">Comunidad en X</a> ·
  <a href="https://21st.dev/mcp/support">Soporte</a>
</p>

<p>
  <a href="https://21st.dev/docs/inspiration">
    <picture>
      <source media="(max-width: 600px)" srcset="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/inspiration-phone.webp">
      <img src="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/inspiration.webp" width="100%" alt="Buscando en 21st el momento «Enviar invitaciones». Se elige un resultado y se guarda en Personal Taste.">
    </picture>
  </a>
</p>

El servidor Magic MCP (`@21st-dev/magic`) ha sido reemplazado por el **MCP de 21st** unificado, que se instala con la **CLI de 21st**. La configuración está en [21st.dev/mcp](https://21st.dev/mcp). Este paquete se sigue publicando como un proxy de compatibilidad ligero para que las configuraciones antiguas sigan funcionando.

## Instalar el MCP de 21st (recomendado)

```bash
npx -y @21st-dev/cli@latest setup
```

Un solo comando conecta Cursor, Claude Code, Codex y VS Code, y añade lienzos (canvases) y Taste.

<p>
  <a href="https://21st.dev/docs/canvas">
    <picture>
      <source media="(max-width: 600px)" srcset="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/iteration-phone.webp">
      <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/iteration.webp">
      <img src="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/iteration-loop.webp" width="100%" alt="Dos direcciones de una página de lanzamiento, una al lado de la otra, en un lienzo. Un comentario en la segunda pide un titular más pequeño, y a continuación llega la versión 2.">
    </picture>
  </a>
</p>

O añade el servidor manualmente. Es un servidor MCP HTTP estándar:

```json
{
  "mcpServers": {
    "21st": {
      "url": "https://21st.dev/api/mcp"
    }
  }
}
```

El cliente abre una página de inicio de sesión de 21st.dev en el primer uso (OAuth). Si tu cliente no es compatible con OAuth, añade en su lugar `"headers": { "x-api-key": "YOUR_21ST_API_KEY" }` a la entrada.

Obtén una clave de API en [21st.dev/mcp](https://21st.dev/mcp).

> **Las claves de API antiguas de Magic se restablecieron.** Las claves emitidas por la antigua consola de Magic ya no funcionan en ningún sitio. Genera una clave nueva en [21st.dev/mcp](https://21st.dev/mcp).

## Qué hace ahora este paquete (v0.2.0+)

`npx -y @21st-dev/magic@latest API_KEY="..."` sigue funcionando: desde la v0.2.0 es un pequeño proxy stdio que reenvía cada mensaje MCP al servidor MCP de 21st. Las entradas existentes de `mcp.json` que hacen referencia a `@21st-dev/magic` siguen funcionando, pero ahora se comunican con el mismo servidor que la CLI de 21st, con las herramientas disponibles para la cuenta autenticada.

La clave de API se acepta en todos los formatos históricos: posicional `API_KEY="..."`, `--API_KEY=...`, `/API_KEY:...`, `-API_KEY ...`, o las variables de entorno `TWENTY_FIRST_API_KEY` / `API_KEY_21ST`.

## Registro

`server.json` refleja la ficha oficial `dev.21st/mcp` del registro. La versión del registro es independiente de la versión de este paquete de compatibilidad.

## Nombres de herramientas antiguos → nombres nuevos

El MCP de 21st sigue aceptando los nombres de herramientas heredados de Magic y los traduce, de modo que los agentes que recuerdan los nombres antiguos siguen funcionando. Prefiere los nombres nuevos:

| Herramienta heredada de Magic | Herramienta del MCP de 21st |
| --- | --- |
| `21st_magic_component_inspiration` | `find` |
| `logo_search` | `find` con tipo `logo` (una consulta por llamada) |

Los nombres del builder y del refiner siguen respondiendo para las cuentas que tienen 21st AI. El servidor también incluye marcadores, bibliotecas de equipo, publicación, vídeos y una comprobación de UI. Conéctate y llama a `tools/list` para ver las herramientas principales, y a `more` para el resto.

## Instalar como plugin

Este repositorio también está empaquetado como plugin de agente: el servidor MCP de 21st más cuatro skills (buscar, mostrar, dibujar y comprobar la UI, publicar, sincronización de diseño y vídeo). No necesitas esperar a ninguna tienda, porque este repo es un marketplace. Añádelo directamente:

```bash
# Claude Code
/plugin install 21st --marketplace 21st-dev/magic-mcp

# Grok Build
grok plugin marketplace add 21st-dev/magic-mcp && grok plugin install 21st --trust

# Codex CLI
codex plugin marketplace add 21st-dev/magic-mcp    # then install "21st" from /plugins
```

No hay que pegar ninguna clave de API: en el primer uso, el cliente abre una página de inicio de sesión de 21st.dev, la apruebas y se conecta.

Fichas en tiendas:

- **Cursor**: instala «21st» desde el [Cursor Marketplace](https://cursor.com/marketplace) e inicia sesión cuando Cursor lo pida.
- **Claude Code**: el repo incluye un manifiesto `.claude-plugin/`: instálalo con `/plugin install` desde cualquier marketplace que incluya este repo, o cárgalo localmente con `claude --plugin-dir .`.

Un cliente sin compatibilidad con OAuth también puede conectarse añadiendo el servidor manualmente con un encabezado `x-api-key` (clave gratuita en [21st.dev/mcp](https://21st.dev/mcp)).

## Enlaces

- Configuración del MCP de 21st y claves de API: https://21st.dev/mcp
- CLI de 21st en npm: https://www.npmjs.com/package/@21st-dev/cli
- 21st, busca y publica interfaces: https://21st.dev

## Preguntas frecuentes

**¿Por qué dejó de funcionar mi antiguo Magic MCP?**
El backend de Magic (`magic.21st.dev`) fue sustituido por el MCP de 21st unificado, y todas las claves de API antiguas se restablecieron por seguridad. Actualiza a una clave nueva desde [21st.dev/mcp](https://21st.dev/mcp). Tu configuración existente de `@21st-dev/magic` volverá a funcionar a través de este proxy de compatibilidad, aunque recomendamos cambiar a `npx -y @21st-dev/cli@latest setup`.

**¿Sigue existiendo `/ui`?**
Usa lenguaje natural: pide a tu agente que busque componentes en 21st o que dibuje una pantalla en un lienzo de 21st. Las antiguas frases de activación `/ui` y `/21` eran una convención de las descripciones de las herramientas heredadas, no del protocolo.
