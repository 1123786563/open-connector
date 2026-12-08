import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Langbase",
  description: "AI 应用基础设施与可检索知识存储",
  auth: {
    api_key: {
      label: "用户/组织 API 密钥",
      placeholder: "LANGBASE_API_KEY",
      description:
        "Langbase 用户或组织 API 密钥，用于 Authorization Bearer 请求头。在 Langbase Studio > API 密钥中创建：https://studio.langbase.com/，并参阅官方指南：https://langbase.com/docs/api-reference/api-keys",
    },
  },
};
