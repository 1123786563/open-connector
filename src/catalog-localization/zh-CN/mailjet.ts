import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mailjet",
  description: "邮件投递、营销活动与联系人管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MJ_APIKEY_PUBLIC",
      description:
        "Mailjet Email API 密钥，用作 HTTP Basic Auth 用户名。在 Mailjet API 密钥管理页面上与 API Secret Key 一起找到：https://app.mailjet.com/account/api_keys。",
    },
  },
};
