# Set up AI clients

Connect any MCP client to `https://api.linkrunway.com/v1/mcp`. In an OAuth client, a workspace owner signs in to LinkRunway and approves access for one workspace. For Grok’s header-based custom connector, an owner generates a token that only creates tracking links for X posts.

Steps follow each provider's documentation as checked on November 22, 2026. Menus move between releases; the server URL does not. Read [Connect with MCP](mcp.md) for how sign-in, access and disconnection work.

## Chat assistants

### Claude

A custom connector on claude.ai, the desktop app and mobile.

[Open Claude](https://claude.ai/customize/connectors).

1. Open Plugins in Claude, or Customize → Connectors. Choose Add, then Add custom connector.
2. Name it LinkRunway, paste the server URL and choose Continue.
3. Under Authentication, choose Sign in now. Claude’s published identity and automatic registration both work. Choose Add.
4. Sign in to LinkRunway, choose the workspace and access, then choose Allow.
5. In a chat, choose +, then Connectors, and turn LinkRunway on.

Who can add it: Free (one custom connector), Pro, Max, Ultra, Team and Enterprise. On Team and Enterprise, an owner adds it under Organization settings, then Connectors; members then choose Connect under Customize, then Connectors.

Source: [Claude custom connectors](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp).

### ChatGPT

A custom MCP server in ChatGPT on the web.

[Open ChatGPT](https://chatgpt.com/plugins).

1. In ChatGPT on the web, open Plugins, choose +, then Add custom MCP server.
2. Name it LinkRunway, paste the server URL and set authentication to OAuth.
3. Check I understand and want to continue, then choose Create as a plugin.
4. Sign in to LinkRunway, choose the workspace and access, then choose Allow.

Who can add it: Availability depends on the account and workspace permissions. On the web, check for Add custom MCP server in Plugins. Business admins and owners can create connections. Enterprise and Edu admins can delegate access.

Source: [ChatGPT custom MCP](https://help.openai.com/en/articles/12584461).

### Perplexity

A custom remote connector.

1. Open Plugins in the sidebar. Choose Add custom, then Add MCP connector, then Remote.
2. Name it LinkRunway and paste the server URL. Under Advanced, set Authentication to OAuth.
3. Select the acknowledgement checkbox, then choose Add.
4. Sign in to LinkRunway, choose the workspace and access, then choose Allow.

Who can add it: Personal accounts. In an organization, an admin first turns on Allow members to add custom connectors, or adds it for everyone under Organization settings, then Connectors.

Source: [Perplexity custom connectors](https://www.perplexity.ai/help-center/en/articles/13915507-adding-custom-remote-connectors).

### Grok

A custom connector in Grok.

[Open Grok](https://grok.com/connectors).

1. In Grok, open Settings, then Connect Apps. Choose Add a custom connector.
2. Name it LinkRunway and enter the server URL. In the LinkRunway console, choose Developers → MCP & AI tools. Under Connections, find X post access and choose Generate post token.
3. Under Headers, set the key to Authorization and paste the entire Bearer value. Choose Add MCP. The token can create X post links for 90 days. Generate a replacement here when it expires.

Who can add it: Grok users. On Grok Business and Enterprise, a team admin first provisions connectors in the xAI cloud console.

Source: [Grok connectors](https://docs.x.ai/grok/connectors).

### Gemini

A custom connected app in Gemini.

[Open Gemini](https://gemini.google.com/apps).

1. In Gemini on the web, open Settings, then Connected Apps (or Personal Intelligence, then Connected Apps).
2. Under Custom apps, choose Add a custom app, paste the server URL and choose Next.
3. Sign in to LinkRunway, choose the workspace and access, then choose Allow.

Who can add it: Personal Google Accounts in the US, 18 or older, using Gemini in English with History on. Connect on the web; it then works in the mobile app.

Source: [Gemini custom apps](https://support.google.com/gemini/answer/17209137).

## Coding tools

### Claude Code

Connect this project and check its sign-in from the terminal.

1. Run the command in your project.
2. Run claude mcp login linkrunway. For a remote terminal, add --no-browser, open the displayed address and paste the final redirect URL into the terminal.
3. Sign in to LinkRunway, choose the workspace and access, then choose Allow.
4. Run claude mcp get linkrunway and check that its status is Connected.
5. For a separate connection to saved creative assets, save the JSON below as linkrunway-creatives.json. Run claude mcp add-json --scope local linkrunway-creatives - < linkrunway-creatives.json, then claude mcp login linkrunway-creatives. Select Share the creative asset library and choose Allow.

Run in a terminal:

```sh
claude mcp add --transport http linkrunway https://api.linkrunway.com/v1/mcp
```

In `linkrunway-creatives.json`:

```json
{
  "type": "http",
  "url": "https://api.linkrunway.com/v1/mcp",
  "oauth": {
    "scopes": "setup creative-assets"
  }
}
```

Without a browser sign-in, generate a 24-hour setup token in the console and use it as a Bearer header. Run in a terminal:

```sh
claude mcp add --transport http linkrunway https://api.linkrunway.com/v1/mcp --header "Authorization: Bearer lr_mcp_…"
```

Source: [Claude Code MCP](https://code.claude.com/docs/en/mcp).

### Codex

The CLI, IDE extension and Codex app share one configuration.

1. Run the command. Codex opens the sign-in when it sees OAuth; otherwise run codex mcp login linkrunway.
2. Sign in to LinkRunway, choose the workspace and access, then choose Allow.
3. To share licensed creative assets, run codex mcp login linkrunway --scopes setup,creative-assets. Select Share the creative asset library on the consent screen and choose Allow.

Run in a terminal:

```sh
codex mcp add linkrunway --url https://api.linkrunway.com/v1/mcp
```

In `~/.codex/config.toml`:

```toml
[mcp_servers.linkrunway]
url = "https://api.linkrunway.com/v1/mcp"
```

Without a browser sign-in, generate a 24-hour setup token in the console and use it as a Bearer header. In `~/.codex/config.toml`:

```toml
[mcp_servers.linkrunway]
url = "https://api.linkrunway.com/v1/mcp"
http_headers = { Authorization = "Bearer lr_mcp_…" }
```

To keep the token in your shell, set `LINKRUNWAY_SETUP_TOKEN` in the environment that launches Codex. Use this configuration for that connection. In `~/.codex/config.toml`:

```toml
[mcp_servers.linkrunway]
url = "https://api.linkrunway.com/v1/mcp"
bearer_token_env_var = "LINKRUNWAY_SETUP_TOKEN"
```

Source: [Codex MCP](https://developers.openai.com/codex/mcp).

### Cursor

Install with one click, then log in.

1. Choose Add to Cursor, or add the JSON to ~/.cursor/mcp.json.
2. In Cursor’s MCP settings, start the sign-in for linkrunway.
3. Sign in to LinkRunway, choose the workspace and access, then choose Allow.

In `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "linkrunway": {
      "url": "https://api.linkrunway.com/v1/mcp"
    }
  }
}
```

Without a browser sign-in, generate a 24-hour setup token in the console and use it as a Bearer header. In `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "linkrunway": {
      "url": "https://api.linkrunway.com/v1/mcp",
      "headers": {
        "Authorization": "Bearer lr_mcp_…"
      }
    }
  }
}
```

Source: [Cursor MCP](https://cursor.com/docs/context/mcp).

### VS Code

GitHub Copilot agent mode, installed with one click.

1. Choose Install in VS Code, or add the JSON to .mcp.json at your workspace root.
2. Start linkrunway from MCP: List Servers. VS Code asks you to sign in.
3. Sign in to LinkRunway, choose the workspace and access, then choose Allow.

In `.mcp.json`:

```json
{
  "mcpServers": {
    "linkrunway": {
      "type": "http",
      "url": "https://api.linkrunway.com/v1/mcp"
    }
  }
}
```

One-click install: [Install in VS Code](https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522linkrunway%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Fapi.linkrunway.com%252Fv1%252Fmcp%2522%257D).

Without a browser sign-in, generate a 24-hour setup token in the console and use it as a Bearer header. Run in a terminal:

```sh
code --add-mcp '{"name":"linkrunway","type":"http","url":"https://api.linkrunway.com/v1/mcp","headers":{"Authorization":"Bearer lr_mcp_…"}}'
```

Source: [VS Code MCP configuration](https://code.visualstudio.com/docs/agents/reference/mcp-configuration).

### Windsurf

Add the server to Cascade’s MCP configuration.

1. Add the JSON to Windsurf’s MCP configuration file.
2. Refresh the MCP servers in Cascade. Windsurf asks you to sign in.
3. Sign in to LinkRunway, choose the workspace and access, then choose Allow.

In `~/.codeium/windsurf/mcp_config.json`:

```json
{
  "mcpServers": {
    "linkrunway": {
      "serverUrl": "https://api.linkrunway.com/v1/mcp"
    }
  }
}
```

Without a browser sign-in, generate a 24-hour setup token in the console and use it as a Bearer header. In `~/.codeium/windsurf/mcp_config.json`:

```json
{
  "mcpServers": {
    "linkrunway": {
      "serverUrl": "https://api.linkrunway.com/v1/mcp",
      "headers": {
        "Authorization": "Bearer lr_mcp_…"
      }
    }
  }
}
```

Source: [Windsurf MCP](https://docs.devin.ai/windsurf/plugins/cascade/mcp).

### Gemini CLI

One command, then /mcp auth.

1. Open a project you trust in Gemini CLI and accept its folder trust prompt.
2. Run the command. Check the connection with gemini mcp list.
3. In Gemini CLI, run /mcp auth linkrunway.
4. Sign in to LinkRunway, choose the workspace and access, then choose Allow.

Run in a terminal:

```sh
gemini mcp add --transport http -s user linkrunway https://api.linkrunway.com/v1/mcp
```

Without a browser sign-in, generate a 24-hour setup token in the console and use it as a Bearer header. Run in a terminal:

```sh
gemini mcp add --transport http -s user -H "Authorization: Bearer lr_mcp_…" linkrunway https://api.linkrunway.com/v1/mcp
```

Source: [Gemini CLI MCP](https://geminicli.com/docs/tools/mcp-server/).

### Other MCP clients

Any client with Streamable HTTP and MCP OAuth, or a custom header.

1. Add a remote MCP server using Streamable HTTP and paste the server URL.
2. A client with MCP OAuth opens LinkRunway’s sign-in. Otherwise, send a setup token as the Authorization header.

In `Any MCP client`:

```text
Transport: Streamable HTTP
URL: https://api.linkrunway.com/v1/mcp
Authentication: OAuth 2.1 (discovered from the server; DCR and client metadata documents supported)
```

Without a browser sign-in, generate a 24-hour setup token in the console and use it as a Bearer header. In `Any MCP client`:

```text
Transport: Streamable HTTP
URL: https://api.linkrunway.com/v1/mcp
Authorization header: Bearer lr_mcp_…
```

Source: [MCP client list](https://modelcontextprotocol.io/clients).

### Verify an SDK event with GitHub Copilot CLI

On the Developers overview, generate a setup prompt and expand **Verify the SDK event in GitHub Copilot CLI**. Merge the server entry into your personal Copilot configuration. Set the environment variable `LINKRUNWAY_SETUP_TOKEN` to the temporary token in the process that launches Copilot. The file and verification question contain the variable reference and event ID respectively. This configuration offers the verification tool to Copilot. The token keeps the permissions shown in your workspace.

In `~/.copilot/mcp-config.json`:

```json
{
  "mcpServers": {
    "linkrunway": {
      "type": "http",
      "url": "https://api.linkrunway.com/v1/mcp",
      "tools": [
        "verify_setup_event"
      ],
      "headers": {
        "Authorization": "Bearer ${LINKRUNWAY_SETUP_TOKEN}"
      }
    }
  }
}
```

Send the indicated SDK setup event and paste the verification question in a Copilot CLI session. Check the returned event ID and receipt time. Run `copilot mcp disable linkrunway` to turn off the local connection and `copilot mcp enable linkrunway` to restore it. An owner can revoke the token in LinkRunway. [GitHub Copilot CLI MCP configuration](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers)

## After you connect

Ask the assistant to list LinkRunway's tools. In Claude or ChatGPT, ask for your workspace setup status. In Grok, ask for a tracking link for an X draft and give the draft a unique key. Open Developers → MCP & AI tools → Connections in your workspace to inspect or revoke access.

## Help

If the host asks for an icon, use the [LinkRunway logo](https://api.linkrunway.com/v1/mcp/icon.png). For help connecting your workspace, email [support@linkrunway.com](mailto:support@linkrunway.com).
