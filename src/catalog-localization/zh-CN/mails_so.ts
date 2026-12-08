import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mails",
  description: "单个与批量邮箱地址验证",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "mails_api_key",
      description:
        "Mails API 密钥，用于 x-mails-api-key 请求头。创建 Mails 账户并从账户设置中复制密钥：https://mails.so/settings（认证指南：https://docs.mails.so/authentication/）。",
    },
  },
};
