import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "JumpServer",
  description: "基础设施特权访问与资源管理",
  auth: {
    custom_credential: {
      fields: {
        mcpEndpoint: {
          label: "MCP SSE 端点",
          placeholder: "https://jumpserver-mcp.example.com/sse",
          description:
            "官方 jumpserver/mcp 服务器的公共 HTTPS SSE 端点。其默认路径为 /sse。可从 https://github.com/jumpserver/mcp 部署服务器。",
        },
        token: {
          label: "JumpServer Bearer 令牌",
          placeholder: "输入 JumpServer API 令牌",
          description:
            "由 jumpserver/mcp 转发到 JumpServer API 的 JumpServer API Bearer 令牌。如果 MCP 服务器启用了 api_key，请配置其接受此相同令牌。",
        },
      },
    },
  },
};
