import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "领星 MCP",
  description: "面向卖家运营与报表的电商 ERP",
  auth: {
    custom_credential: {
      fields: {
        serverUrl: {
          label: "MCP 服务器 URL",
          placeholder: "https://openmcp.lingxing.com/mcp-servers/lingxing-mcp",
          description:
            "绑定到您的 ERP 账户的官方 Lingxing MCP Server URL。按照 https://www.lingxing.com/help/article/mcp 中的说明从“AI 助手 > 管理 MCP”复制。仅接受 openmcp.lingxing.com。",
        },
        mcpKey: {
          label: "X-Mcp-Key",
          placeholder: "粘贴您的领星 X-Mcp-Key",
          description:
            "用于认证 Lingxing MCP 连接的 X-Mcp-Key。按照 https://www.lingxing.com/help/article/mcp 中的说明从“AI 助手 > 管理 MCP”复制或重新生成。",
        },
      },
    },
  },
};
