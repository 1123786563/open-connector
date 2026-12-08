import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Tisane",
  description: "文本理解、情感分析与有害内容检测",
  auth: {
    api_key: {
      label: "API 订阅密钥",
      placeholder: "TISANE_API_KEY",
      description:
        "Tisane API 订阅密钥，在 Ocp-Apim-Subscription-Key 标头中发送。在 Tisane 开发者门户查看您的主密钥或辅助密钥：https://dev.tisane.ai/profile",
    },
  },
};
