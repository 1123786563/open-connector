import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Brevo",
  description: "营销联系人管理与客户沟通活动",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "xkeysib_...",
      description:
        "Brevo API 密钥，随 api-key 请求头使用。请在“设置”>“SMTP 与 API”>“API 密钥与 MCP”中创建：https://app.brevo.com/settings/keys/api。",
    },
  },
};
