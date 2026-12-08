import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Skyvern",
  description: "使用 AI 自动执行网页任务与工作流",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_SKYVERN_API_KEY",
      description:
        "通过 x-api-key 请求头发送的 Skyvern API 密钥。可在 Skyvern 设置中查看或复制密钥：https://app.skyvern.com/settings。",
    },
  },
};
