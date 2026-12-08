import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Browse AI",
  description: "无代码网页数据提取与变化监测",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_SECRET_API_KEY",
      description:
        "Browse AI 秘密 API 密钥，通过 Authorization Bearer 头传递。在 Browse AI 仪表盘的 API 选项卡中创建：https://help.browse.ai/en/articles/12683249-api-guide-getting-started。",
    },
  },
};
