import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Stripe",
  description: "在线支付处理与订阅计费基础设施",
  auth: {
    api_key: {
      label: "Secret API 密钥",
      placeholder: "sk_test_...",
      description:
        "Stripe Secret 或 Restricted API 密钥作为 Bearer 令牌发送。在 Stripe 仪表盘的 API 密钥页面查看和创建密钥：https://dashboard.stripe.com/apikeys。",
    },
  },
};
