import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "MailBluster",
  description: "邮件营销受众与订阅者档案管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MAILBLUSTER_API_KEY",
      description:
        "MailBluster API 密钥，随 Authorization 请求头发送。登录后从 MailBluster 的“品牌设置 > API 密钥”创建：https://app.mailbluster.com/api-doc/getting-started。",
    },
  },
};
