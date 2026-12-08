import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Coda",
  description: "结合数据表、计划与工作跟踪的协作文档",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "coda_api_token",
      description:
        "与 Authorization Bearer 请求头一起使用的 Coda API 令牌。请从您的 Coda 账户页面生成：https://coda.io/account。",
    },
  },
};
