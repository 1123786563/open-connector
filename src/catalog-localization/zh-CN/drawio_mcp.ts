import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "draw.io MCP",
  description: "使用 Mermaid 与 draw.io 图形制作技术图表",
  auth: {
    custom_credential: {
      fields: {
        mcpEndpoint: {
          label: "MCP 服务 URL",
          placeholder: "https://mcp.draw.io/mcp",
          description:
            "无需凭据，此连接只选择 MCP 服务。留空使用 mcp.draw.io 官方托管服务，图表内容会发送给该服务。自建服务请填写 jgraph/drawio-mcp 的 mcp-app-server 公网 HTTPS /mcp 地址，版本须为 1.0.4 或更新版本；旧版本不返回编辑器链接。",
        },
      },
    },
  },
};
