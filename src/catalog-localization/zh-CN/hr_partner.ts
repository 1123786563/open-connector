import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "HR Partner",
  description: "员工档案、招聘与人力资源管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "hr_partner_api_key",
      description:
        "随 x-api-key 请求头发送的 HR Partner API 密钥。登录后可在 HR Partner 账户的 API 设置中生成或管理 API 密钥：https://developer.hrpartner.io/#authentication。",
    },
  },
};
