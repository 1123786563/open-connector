import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Checkout.com",
  description: "企业支付处理与客户账户管理",
  auth: {
    api_key: {
      label: "Secret API 密钥",
      placeholder: "sk_sbox_... 或 sk_...",
      description:
        "Checkout.com Secret API 密钥，作为 Bearer 令牌发送。请在 Checkout.com 控制台的 Developers > Keys 下创建和管理密钥：https://support.checkout.com/hc/en-us/articles/14327325708562-Access-API-secret-and-public-keys",
    },
  },
};
