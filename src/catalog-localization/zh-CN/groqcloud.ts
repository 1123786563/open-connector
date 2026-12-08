import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "GroqCloud",
  description: "用于对话与音频处理的 AI 模型推理",
  auth: {
    api_key: {
      label: "API 密钥",
      description: "用于 Authorization Bearer 头的 GroqCloud API 密钥。从 https://console.groq.com/keys 获取。",
    },
  },
};
