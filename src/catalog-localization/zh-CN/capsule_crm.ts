import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Capsule CRM",
  description: "客户关系、销售机会与跟进任务管理",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "capsule_personal_access_token",
      description:
        "作为 Authorization: Bearer <token> 发送的 Capsule CRM 个人访问令牌。可在 Capsule 账户设置中创建：https://developer.capsulecrm.com/v2/overview/authentication",
    },
  },
};
