import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "MailboxValidator",
  description: "邮箱验证与临时地址检测",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MAILBOX_VALIDATOR_API_KEY",
      description:
        "MailboxValidator 会将您的 API 密钥作为 key 查询参数发送。请从 MailboxValidator 仪表盘获取：https://www.mailboxvalidator.com/dashboard",
    },
  },
};
