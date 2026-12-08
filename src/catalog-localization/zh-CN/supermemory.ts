import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Supermemory",
  description: "持久化 AI 记忆与可搜索文档知识",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sm_...",
      description:
        "Supermemory API 密钥，作为 Bearer 令牌发送。在 Supermemory 控制台创建或复制密钥：https://console.supermemory.ai",
    },
  },
};
