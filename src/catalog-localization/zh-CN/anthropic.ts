import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Anthropic",
  description: "用于文本生成与推理的 Claude 语言模型",
  auth: {
    api_key: {
      label: "API 密钥",
      description:
        "Anthropic API 密钥，用于 x-api-key 头。请在 Anthropic 控制台创建或管理 API 密钥：https://console.anthropic.com/settings/keys。",
    },
  },
};
