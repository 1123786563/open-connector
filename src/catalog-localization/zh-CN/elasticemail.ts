import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Elastic Email",
  description: "邮件投递与营销联系人名单管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "Elastic Email API 密钥",
      description:
        "Elastic Email API 密钥，用于 X-ElasticEmail-ApiKey 请求头。在 Elastic Email API 设置中管理访问令牌：https://app.elasticemail.com/marketing/settings/new/manage-api。",
    },
  },
};
