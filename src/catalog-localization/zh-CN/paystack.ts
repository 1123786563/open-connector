import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Paystack",
  description: "在线收款与客户交易记录",
  auth: {
    api_key: {
      label: "密钥",
      placeholder: "sk_test_...",
      description: "Paystack 密钥，用于 Authorization Bearer 头。从 https://paystack.com/docs/api/ 管理密钥。",
    },
  },
};
