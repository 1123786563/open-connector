import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mailsoftly",
  description: "邮件营销联系人与受众列表管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "mailsoftly_api_token",
      description:
        "Mailsoftly API 令牌，直接放在 Authorization 请求头中发送。登录后在“设置 > API 密钥”下创建或查看：https://app.mailsoftly.com/。",
    },
  },
};
