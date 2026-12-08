import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "StealthGPT",
  description: "根据指令生成与改写 AI 文本",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "YOUR_STEALTHGPT_API_TOKEN",
      description:
        "通过 api-token 请求头发送的 StealthGPT API 令牌。启用 API 访问后，从 API Key 标签页复制令牌：https://www.stealthgpt.ai/api-dashboard/api-key。",
    },
  },
};
