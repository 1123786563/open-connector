import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TypeSafe AI",
  description: "提供结构化决策与置信度的 AI 分类及评分",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TYPESAFE_API_KEY",
      description:
        "作为 Bearer Token 发送的 TypeSafe API 密钥。请在 TypeSafe 官方控制台创建或查看密钥：https://console.typesafe.ai/keys。",
    },
  },
};
