import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Appstle Subscriptions",
  description: "Shopify 店铺商品周期性订阅管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "apst_...",
      description:
        "通过 X-API-Key 头发送的 Appstle API 密钥。在 Appstle 管理面板的设置 > API 密钥管理中创建：https://developers.appstle.com/subscription/authentication",
    },
  },
};
