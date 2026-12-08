import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Replicate",
  description: "托管 AI 模型推理与预测结果管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "r8_...",
      description:
        "Replicate API 令牌，与 Authorization Bearer 请求头一起使用。在官方 API 令牌页面上创建或管理令牌：https://replicate.com/account/api-tokens。",
    },
  },
};
