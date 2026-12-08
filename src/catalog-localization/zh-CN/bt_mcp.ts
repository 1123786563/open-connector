import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "宝塔 MCP",
  description: "通过宝塔面板工具管理服务器与网站",
  auth: {
    custom_credential: {
      fields: {
        serverUrl: {
          label: "MCP 服务器 URL",
          placeholder: "https://203.0.113.10:8765/bt-mcp-instance/mcp",
          description:
            "从宝塔面板 MCP 服务 > 安全授权复制的私密 HTTPS MCP Server URL。请遵循 https://docs.bt.cn/ai-ops/mcp/installation，并在服务器防火墙、云防火墙和 MCP IP 白名单中放行 Connector 出口 IP 47.84.20.53。",
        },
        authorizationToken: {
          label: "授权令牌",
          placeholder: "粘贴您的宝塔面板 MCP 授权令牌",
          description:
            "从宝塔面板 MCP 服务 > 安全授权中，与 MCP 服务器 URL 一起复制的 Bearer Token。请遵循 https://docs.bt.cn/ai-ops/mcp/installation，如果泄露请立即重新生成。",
        },
      },
    },
  },
};
