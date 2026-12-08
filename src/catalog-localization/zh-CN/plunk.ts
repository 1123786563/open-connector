import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Plunk",
  description: "事务邮件发送与联系人事件追踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sk_...",
      description:
        "Plunk API 密钥，与 Authorization Bearer 请求头一起使用。在 Plunk 项目的“设置”->“API 密钥”中找到：https://docs.useplunk.com/guides/api-keys。",
    },
  },
};
