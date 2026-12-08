import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Namely",
  description: "员工档案与人力资源信息管理",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "NAMELY_PAT",
      description:
        "Namely 个人访问令牌，通过 Authorization Bearer 头发送。参见官方认证文档：https://developers.namely.com/docs/namely-api/ZG9jOjE1NTkwMDU5-authentication。",
    },
  },
};
