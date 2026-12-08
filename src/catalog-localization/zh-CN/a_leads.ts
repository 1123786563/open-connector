import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "A-Leads",
  description: "企业邮箱查找与职业联系人信息验证",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "A_LEADS_API_KEY",
      description:
        "A-Leads API 密钥，通过 x-api-key 请求头发送。可在 A-Leads 账户中创建或查看，API 文档见 https://docs.a-leads.co/docs。",
    },
  },
};
