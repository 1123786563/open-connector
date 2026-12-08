import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ProxiedMail",
  description: "邮件转发别名与收件记录管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "PROXIEDMAIL_API_TOKEN",
      description:
        "ProxiedMail API 令牌，随 Token 请求头发送。从 ProxiedMail 设置的 API 页面复制：https://proxiedmail.com/en/settings。",
    },
  },
};
