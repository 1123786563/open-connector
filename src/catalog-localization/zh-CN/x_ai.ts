import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "xAI",
  description: "面向会话式 AI 应用的 Grok 语言模型",
  auth: {
    api_key: {
      label: "API 密钥",
      description:
        "用于 Authorization Bearer 头的 xAI API 密钥。在 https://console.x.ai 的 xAI 控制台中创建或管理密钥。",
    },
  },
};
