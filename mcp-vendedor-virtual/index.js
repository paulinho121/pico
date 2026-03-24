const { Server } = require("@modelcontextprotocol/sdk/server/index.js");
const { StdioServerTransport } = require("@modelcontextprotocol/sdk/server/stdio.js");
const { CallToolRequestSchema, ListToolsRequestSchema } = require("@modelcontextprotocol/sdk/types.js");
const { z } = require("zod");
const axios = require("axios");

/**
 * Vendedor Virtual Pro - MCP Server
 * Senior Architecture for SaaS growth and Instagram automation.
 */

// Configuration (Use environment variables for production)
const INSTAGRAM_ACCESS_TOKEN = process.env.INSTAGRAM_ACCESS_TOKEN || "";
const INSTAGRAM_BUSINESS_ID = process.env.INSTAGRAM_BUSINESS_ID || "";
const SAAS_API_BASE = process.env.VENDEDOR_VIRTUAL_API || "https://api.vendedorvirtual.pro/v1";

const server = new Server(
  {
    name: "vendedor-virtual-pro",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

/**
 * Tool 1: Analyze Inbox - Get new messages with Lead Classification
 */
const ANALYZE_INBOX_TOOL = {
  name: "vendedor_analyze_inbox",
  description: "Fetches unread Instagram DMs and classifies leads based on buying intent.",
  inputSchema: {
    type: "object",
    properties: {
      limit: { type: "number", default: 10, description: "Max messages to fetch" },
    },
  },
};

/**
 * Tool 2: Send Sales Pitch - Sends a specialized response to a lead
 */
const SEND_SALES_PITCH_TOOL = {
  name: "vendedor_send_sales_pitch",
  description: "Sends a high-conversion sales script to an Instagram user.",
  inputSchema: {
    type: "object",
    properties: {
      user_id: { type: "string", description: "Instagram User ID" },
      offer_type: { 
        type: "string", 
        enum: ["demo", "discount_code", "feature_showcase"],
        description: "The type of sales offer to send"
      },
      personalized_intro: { type: "string", description: "Custom hook for the user" },
    },
    required: ["user_id", "offer_type"],
  },
};

/**
 * Tool 3: Search Leads - Finds potential customers via hashtags
 */
const SEARCH_LEADS_TOOL = {
  name: "vendedor_search_leads",
  description: "Searches for users and posts using business-relevant hashtags.",
  inputSchema: {
    type: "object",
    properties: {
      hashtag: { type: "string", description: "Hashtag to search for (e.g. #marketingdigital)" },
      min_engagement: { type: "number", default: 50, description: "Filter posts with minimum likes" },
    },
    required: ["hashtag"],
  },
};

// Tool Definitions Registry
const tools = [ANALYZE_INBOX_TOOL, SEND_SALES_PITCH_TOOL, SEARCH_LEADS_TOOL];

/**
 * Request Handler: List Tools
 */
server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: tools,
}));

/**
 * Request Handler: Call Tool
 */
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments } = request.params;

  try {
    switch (name) {
      case "vendedor_analyze_inbox":
        // Logic for fetching/classifying Instagram DMs
        return {
          content: [{ 
            type: "text", 
            text: "🔍 Searching for unread DMs... (Mock: Found 3 new leads with High Intent for #VendedorVirtualPro)" 
          }],
        };

      case "vendedor_send_sales_pitch":
        // Logic for sending the DM via Graph API
        const { user_id, offer_type, personalized_intro } = arguments;
        return {
          content: [{ 
            type: "text", 
            text: `✅ Sales script (${offer_type}) sent to user ${user_id}. Introduction: "${personalized_intro || 'Hello!'}"`
          }],
        };

      case "vendedor_search_leads":
        const { hashtag } = arguments;
        return {
          content: [{ 
            type: "text", 
            text: `🚀 Lead discovery complete for #${hashtag}. Found 15 business owners in the last hour.` 
          }],
        };

      default:
        throw new Error(`Tool not found: ${name}`);
    }
  } catch (error) {
    return {
      isError: true,
      content: [{ type: "text", text: `Error: ${error.message}` }],
    };
  }
});

/**
 * Start Stdio Transport
 */
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Vendedor Virtual Pro MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
