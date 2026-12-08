import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Contentful",
  description: "无头内容建模、编辑与本地化管理",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "CFPAT-...",
      description:
        "Contentful 个人访问令牌，用于 Authorization Bearer 请求头。可在 Contentful Web 应用的“设置 > CMA 令牌”中获取：https://app.contentful.com/account/profile/cma_tokens。",
    },
  },
};
