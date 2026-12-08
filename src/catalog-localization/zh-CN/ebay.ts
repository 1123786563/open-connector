import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "eBay",
  description: "查询卖家订单并登记发货物流",
  auth: {
    oauth2: {
      fields: {
        ruName: {
          label: "RuName",
          description:
            "在 https://developer.ebay.com/my/keys 创建 Production keyset，将 App ID 填入 Client ID、Cert ID 填入 Client Secret。在 User Tokens 下配置启用 OAuth 的 RuName，将 Connector 回调地址设为 Auth accepted URL，再在此填写 RuName。说明：https://developer.ebay.com/api-docs/static/oauth-redirect-uri.html。",
        },
      },
    },
  },
};
