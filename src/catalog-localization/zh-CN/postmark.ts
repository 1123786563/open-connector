import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Postmark",
  description: "事务邮件发送与发件送达追踪",
  auth: {
    api_key: {
      label: "服务器令牌",
      placeholder: "server_token",
      description:
        "Postmark 服务器令牌，随 X-Postmark-Server-Token 请求头发送。在“服务器”->“API 令牌”下找到：https://postmarkapp.com/support/article/1008-what-are-the-account-and-server-api-tokens。",
    },
  },
};
