import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "EmailOctopus",
  description: "邮件营销活动、订阅者与联系人名单",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "00000000-0000-0000-0000-000000000000",
      description:
        "官方 v1 API 使用的 EmailOctopus API 密钥。在您的 EmailOctopus 账户的 API 密钥页面创建或管理：https://help.emailoctopus.com/article/165-how-to-create-and-delete-api-keys",
    },
  },
};
