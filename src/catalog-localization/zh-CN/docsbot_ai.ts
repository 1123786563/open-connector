import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "DocsBot AI",
  description: "知识来源搜索与基于文档的 AI 问答",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DOCSBOT_API_KEY",
      description:
        "DocsBot AI 用户 API 密钥，作为 Bearer 令牌发送。可在 DocsBot 仪表板的“API 密钥”部分创建或更改：https://docsbot.ai/app/api",
    },
  },
};
