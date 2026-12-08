import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Walmart Marketplace",
  description: "电商平台销售、商品、订单与库存管理",
  auth: {
    custom_credential: {
      fields: {
        clientId: {
          label: "客户端 ID",
          placeholder: "粘贴您的 Walmart Marketplace 客户端 ID",
          description:
            "您的卖家自有 Walmart Marketplace 应用的客户端 ID。可在 Walmart 开发者门户中创建或查看 API 密钥：https://developer.walmart.com/",
        },
        clientSecret: {
          label: "客户端密钥",
          placeholder: "粘贴您的 Walmart Marketplace 客户端密钥",
          description:
            "与卖家应用客户端 ID 配对的客户端密钥。可在 Walmart 开发者门户的“API 密钥”下查看：https://developer.walmart.com/",
        },
      },
    },
  },
};
