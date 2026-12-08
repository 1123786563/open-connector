import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "CompanyEnrich",
  description: "企业资料补全、发现与相似企业查询",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "COMPANYENRICH_API_TOKEN",
      description:
        "CompanyEnrich API 令牌，用于 Authorization Bearer 请求头。可在 CompanyEnrich 平台注册获取 API 密钥：https://docs.companyenrich.com/docs/getting-started",
    },
  },
};
