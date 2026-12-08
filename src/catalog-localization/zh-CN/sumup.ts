import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SumUp",
  description: "商家收款处理与客户支付管理",
  auth: {
    api_key: {
      label: "Secret API 密钥",
      placeholder: "sk_live_...",
      description:
        "SumUp Secret 或 Restricted API 密钥作为 Bearer 令牌发送。在 https://me.sumup.com/developers 创建和管理 API 密钥。",
    },
  },
};
