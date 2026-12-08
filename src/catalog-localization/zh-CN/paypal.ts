import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "PayPal",
  description: "在线支付与商家交易管理",
  auth: {
    custom_credential: {
      fields: {
        clientId: {
          label: "客户端 ID",
          placeholder: "PAYPAL_CLIENT_ID",
          description:
            "用于获取访问令牌的 PayPal REST 应用客户端 ID。从 PayPal 开发者仪表板的“应用与凭据”中复制：https://developer.paypal.com/dashboard/applications/。",
        },
        clientSecret: {
          label: "客户端密钥",
          placeholder: "PAYPAL_CLIENT_SECRET",
          description:
            "与 PayPal REST 应用客户端 ID 配对的密钥。从 PayPal 开发者仪表板的“应用与凭据”中复制并保密：https://developer.paypal.com/dashboard/applications/。",
        },
        environment: {
          label: "环境",
          placeholder: "sandbox",
          description:
            "对于测试应用凭据使用 sandbox，对于生产应用凭据使用 live。PayPal 在这些环境之间保持凭据分离：https://developer.paypal.com/api/rest/requests/。",
        },
      },
    },
  },
};
