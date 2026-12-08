import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Outline",
  description: "团队协作知识库与可搜索文档",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ol_api_...",
      description:
        "Outline API 密钥，用于 Authorization Bearer 请求头。可在 Outline 工作区的“设置 -> API 密钥”中创建或管理：https://docs.getoutline.com/s/guide/doc/api-1rEIXDfLF6",
    },
  },
};
