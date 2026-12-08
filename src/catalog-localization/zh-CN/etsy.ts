import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Etsy",
  description: "查询店铺商品、库存和订单，并登记发货",
  auth: {
    oauth2: {
      fields: {
        sharedSecret: {
          label: "Shared Secret",
          description:
            "在 https://www.etsy.com/developers/your-apps 获取应用的 keystring 和 shared secret。将 keystring 填入 Client ID，将同一应用的 shared secret 填在此处，并在该应用中登记 Connector 的 HTTPS 回调地址。",
        },
      },
    },
  },
};
