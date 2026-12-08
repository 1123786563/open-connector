import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SuperSaaS",
  description: "在线预订、预约日程与资源管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SUPERSAAS_API_KEY",
      description:
        "SuperSaaS 账户 API 密钥随账户名一起用于 API 请求。登录后在账户信息底部生成：https://www.supersaas.com/accounts/edit#api_key。",
    },
  },
};
