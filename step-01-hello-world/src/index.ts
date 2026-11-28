import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

function createServer() {
  const server = new McpServer({
    name: "learn-mcp-step-01",
    version: "1.0.0",
  });

  server.tool(
    "greet",
    "Greet a person by name with a friendly message",
    { name: z.string().describe("Name of the person to greet") },
    async ({ name }) => ({
      content: [{ type: "text", text: `Hello, ${name}! Welcome to Stockroom.` }],
    })
  );

  server.tool(
    "get_time",
    "Get the current time in an optional IANA timezone",
    { timezone: z.string().optional().describe("e.g. Asia/Karachi, UTC") },
    async ({ timezone }) => {
      const tz = timezone || "UTC";
      const now = new Date().toLocaleString("en-US", { timeZone: tz });
      return {
        content: [{ type: "text", text: `Current time in ${tz}: ${now}` }],
      };
    }
  );

  return server;
}

export default createMcpHandler(
  (request) => createServer(),
  { basePath: "/mcp" }
);
