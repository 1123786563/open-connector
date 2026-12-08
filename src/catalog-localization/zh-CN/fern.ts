import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Fern",
  description: "支付账户、交易记录与汇率信息",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "FERN_API_KEY",
      description:
        "Fern API 密钥，作为 Bearer token 发送。请在 Fern 开发者仪表板中创建或管理 API 密钥：https://dashboard.fernhq.com/。",
    },
  },
};
