import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Flexmail",
  description: "邮件营销联系人、偏好与兴趣订阅",
  auth: {
    custom_credential: {
      fields: {
        accountId: {
          label: "账户 ID",
          placeholder: "FLEXMAIL_ACCOUNT_ID",
          description: "用作 HTTP 基本认证用户名的 Flexmail 账户 ID。在 Flexmail 应用的设置页面中找到。",
        },
        personalAccessToken: {
          label: "个人访问令牌",
          placeholder: "FLEXMAIL_PERSONAL_ACCESS_TOKEN",
          description:
            "用作 HTTP 基本认证密码的 Flexmail 个人访问令牌。在设置 > API > 个人访问令牌中创建或查看令牌：https://api.flexmail.eu/documentation/。",
        },
      },
    },
  },
};
