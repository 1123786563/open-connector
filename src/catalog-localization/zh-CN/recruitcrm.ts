import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Recruit CRM",
  description: "招聘候选人、职位与客户关系管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "recruitcrm_api_token",
      description:
        "Recruit CRM API 令牌，用于 Authorization Bearer 请求头。从 Recruit CRM 管理设置中获取；官方认证指南见 https://docs.recruitcrm.io/docs/rcrm-api-reference/ZG9jOjExMDcyMQ-authentication。",
    },
  },
};
