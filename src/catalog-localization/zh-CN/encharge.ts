import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Encharge",
  description: "客户邮件自动化与事务消息投递",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ENCHARGE_API_KEY",
      description:
        "用于 X-Encharge-Token 请求头的 Encharge API 密钥。从您的 Encharge 账户页面获取：https://app.encharge.io/account/info。",
    },
  },
};
