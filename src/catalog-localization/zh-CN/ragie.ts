import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Ragie",
  description: "面向 AI 知识应用的文档摄取与检索",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ragie_api_key",
      description:
        "Ragie API 密钥，与 Authorization Bearer 请求头一起使用。按照 https://docs.ragie.ai/docs/step-1-create-an-api-key 的官方指南创建。",
    },
  },
};
