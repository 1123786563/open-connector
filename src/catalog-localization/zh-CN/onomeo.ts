import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "onomeo",
  description: "用于生成与推理的统一 AI 模型访问",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_API_KEY",
      description:
        "在 https://onomeo.com/dashboard 创建 API 密钥。请求使用 Bearer 鉴权；付费模型使用账户额度，免费模型受使用限额约束。",
    },
  },
};
