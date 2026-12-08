import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "GPTZero",
  description: "带统计置信评分的 AI 生成文本检测",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_GPTZERO_API_KEY",
      description:
        "通过 x-api-key 头发送的 GPTZero API 密钥。创建账户，订阅 API 访问权限，并从 GPTZero API 页面复制密钥：https://app.gptzero.me/app/api。",
    },
  },
};
