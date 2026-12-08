import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Stability AI",
  description: "用于创意媒体制作的生成式 AI 模型",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sk-...",
      description:
        "Stability AI API 密钥与 Authorization Bearer 标头一起使用。从 https://platform.stability.ai/account/keys 创建或复制。",
    },
  },
};
