import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Eden AI",
  description: "统一 AI 模型访问与对话文本生成",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "EDENAI_API_KEY",
      description:
        "Eden AI API 密钥，用于 Authorization Bearer 头。可在官方 API 设置页面创建和管理 API 密钥：https://help.edenai.co/en/articles/9582344-api-settings。",
    },
  },
};
