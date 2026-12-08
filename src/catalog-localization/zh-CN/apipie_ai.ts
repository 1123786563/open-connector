import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "APIpie AI",
  description: "统一访问对话生成与文本向量模型",
  auth: {
    api_key: {
      label: "API 密钥",
      description:
        "用于 Authorization Bearer 头的 APIpie AI API 密钥。可在 https://apipie.ai/profile/api-keys 创建或管理密钥。",
    },
  },
};
