import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Skyfire",
  description: "服务市场的 AI 代理支付与身份验证",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "skyfire_...",
      description:
        "Skyfire Buyer 或 Seller 代理 API 密钥随 skyfire-api-key 标头发送。在 Skyfire 仪表盘中为您的代理账户创建：https://app.skyfire.xyz/。",
    },
  },
};
