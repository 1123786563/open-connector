import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  description: "用于对话文本回复的语言模型推理",
  auth: {
    api_key: {
      label: "API 密钥",
      description: "用于调用 DeepSeek API 的密钥。在 https://platform.deepseek.com/api_keys 创建或管理密钥。",
    },
  },
};
