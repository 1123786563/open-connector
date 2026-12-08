import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "MailGenius",
  description: "邮件送达率测试与消息审计分析",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "mailgenius_api_token",
      description:
        "MailGenius API 令牌，随 Authorization Bearer 请求头发送。在 MailGenius 应用程序中创建和管理 API 令牌：https://app.mailgenius.com/。",
    },
  },
};
