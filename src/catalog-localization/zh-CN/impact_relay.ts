import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Impact Relay",
  description: "选择 AI 模型并生成聊天回复",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sk-imp-...",
      description: "在 https://impact-relay.com/api-keys 创建 API 密钥。",
    },
  },
};
