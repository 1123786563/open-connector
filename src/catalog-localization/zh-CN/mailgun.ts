import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mailgun",
  description: "邮件发送基础设施与投递事件跟踪",
  auth: {
    api_key: {
      label: "私有 API 密钥",
      placeholder: "key-...",
      description:
        "Mailgun 私有 API 密钥，与 HTTP Basic 认证一起使用，格式为 api:YOUR_API_KEY。在 Mailgun 安全设置中创建或查看 API 密钥：https://app.mailgun.com/settings/api_security。",
    },
  },
};
