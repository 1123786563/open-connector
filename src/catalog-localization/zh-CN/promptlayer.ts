import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "PromptLayer",
  description: "大模型提示词管理与请求可观测性",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PROMPTLAYER_API_KEY",
      description:
        "在 X-API-KEY 请求头中发送的 PromptLayer API 密钥。可在 PromptLayer 仪表板的 API 密钥页面生成 API 密钥：https://dashboard.promptlayer.com/",
    },
  },
};
