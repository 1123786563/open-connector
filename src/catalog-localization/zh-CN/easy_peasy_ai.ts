import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Easy-Peasy.AI",
  description: "支持可配置文本生成模板的 AI 写作工具",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "您的 Easy-Peasy.AI API 密钥",
      description: "在 https://easy-peasy.ai/settings/api 创建 Easy-Peasy.AI API 密钥，通过 x-api-key 请求头进行鉴权。",
    },
  },
};
