import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TikTok Shop",
  description:
    "运营管理 TikTok Shop 新加坡（ROW）及跨区店铺：仓库与物流、商品改价与改库存、订单与包裹发货面单、取消单与退货退款、结算账单与促销活动，并支持实时事件 Webhook 推送触发器。",
  auth: {
    oauth2: {
      fields: {
        serviceId: {
          label: "Service ID",
          description:
            "Find your service ID in App & Service at https://partner.tiktokshop.com/ (SG/ROW) or https://partner.us.tiktokshop.com/ (US). Enter that app's app key as Client ID and app secret as Client Secret, register the connector callback as the app Redirect URL, and enable the required Shop, Logistics, Product, Order, Fulfillment, Return/Refund, Finance, Promotion and Event scopes.",
        },
        market: {
          label: "Authorization market",
          placeholder: "ROW or US",
          description:
            "Enter ROW for Singapore (SG), SEA, UK, EU and other rest-of-world seller authorizations, or US for the US seller authorization entry. Use the market of your TikTok Shop app.",
        },
      },
    },
  },
};
