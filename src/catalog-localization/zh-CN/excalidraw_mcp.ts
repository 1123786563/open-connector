import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Excalidraw MCP",
  description: "基于结构化绘图元素渲染手绘风格图表",
  auth: {
    custom_credential: {
      fields: {
        mcpEndpoint: {
          label: "MCP 端点 URL",
          placeholder: "https://mcp.excalidraw.com",
          description: "可选的公共 HTTPS Excalidraw MCP 端点。留空则使用 https://mcp.excalidraw.com。",
        },
      },
    },
  },
};
