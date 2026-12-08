import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "金十数据",
  description: "财经新闻、市场行情与经济日历",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sk-...",
      description:
        "金十数据 MCP API 密钥，用作 Bearer 令牌。登录金十数据智能开放平台，激活并复制 MCP Token：https://mcp.jin10.com/app/。",
    },
  },
};
