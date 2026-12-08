import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Readwise",
  description: "阅读划线收集与待读文档整理",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "READWISE_ACCESS_TOKEN",
      description:
        "Readwise 访问令牌，用于 Authorization: Token <token> 请求头。从 Readwise 访问令牌页面复制：https://readwise.io/access_token。",
    },
  },
};
