import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "flomo",
  description: "个人笔记记录、搜索、标签与回顾",
  auth: {
    api_key: {
      label: "Webhook 地址",
      placeholder: "https://flomoapp.com/iwh/...",
      description:
        "粘贴你的 flomo 专用 Webhook 地址。你可以从 https://flomoapp.com/mine?source=incoming_webhook 复制。",
    },
    custom_credential: {
      fields: {
        token: {
          label: "MCP Token",
          placeholder: "flomo_mcp_token",
          description:
            "用于 https://flomoapp.com/mcp 的 flomo MCP token，通过 Authorization: Bearer 请求头传递。这需要 flomo Max 会员：https://help.flomoapp.com/membership/pro.html。从 flomo MCP Token 设置页面创建或复制 token：https://help.flomoapp.com/advance/mcp/token.html。",
        },
      },
    },
  },
};
