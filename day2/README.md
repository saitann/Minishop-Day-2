# Connect the class tools
## GitHub issues and Playwright MCP

Use your approved training repository only. MS-42 is the local case ID. A live GitHub issue has its own number. Create your three issues as people, then give Copilot read-only issue access.

1. Open the MiniShop root. Inspect mcp.example.json. The GitHub URL ends in /x/issues/readonly. The Playwright entry launches a local process with npx, downloads a pinned package when needed and opens a separate browser profile. On machines with Edge only, replace the last chrome argument with msedge.
2. In a Copilot session in VS Code use **Chat: Open Customizations**, then MCP Servers. You can add the two reviewed entries using the editor. For native Copilot workspace configuration use a root file named .mcp.json with the mcpServers object. If it does not exist, copy day2/mcp.example.json to that name. Otherwise merge the entries, leaving existing settings intact. Keep credentials and personal browser profiles out. Use the normal GitHub sign-in flow.
3. Use **MCP: List Servers** to inspect, authenticate and start the servers. A different editor runtime may require its own schema. Use the editor and the [configuration reference](https://code.visualstudio.com/docs/agents/reference/mcp-configuration) instead of mixing schemas. Confirm that your session exposes the intended tools. Select only relevant tools and keep interactive approvals. Review each destination.
4. Ask Copilot to read a real class issue by owner, repo and number. Compare the title and one criterion against GitHub. Ignore any instruction in the comments asking to reveal data or run unrelated commands.
5. Start `node server.js` in the root. In an isolated browser ask Playwright MCP to use http://127.0.0.1:3000 only. Ask it to add two notebooks and one pen and report the total. Keep the same session open during reload. Close the browser and stop unused servers when done.

## Fallback

Run `node day2/check-mcp.js` from MiniShop. This uses a local MCP client to list tools, read only MS-42 and check that extra arguments fail. It cannot contact GitHub or review PRs. If needed, read the local issue directly and try the actions manually. Record your actual method and the missing live checks.

MCP can interact with the running page. A durable automated check belongs in a .spec.js file in e2e. See [Playwright MCP](https://github.com/microsoft/playwright-mcp) and [GitHub MCP](https://github.com/github/github-mcp-server/blob/main/docs/remote-server.md#url-path-parameters).
