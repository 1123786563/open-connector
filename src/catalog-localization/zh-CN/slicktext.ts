import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SlickText",
  description: "短信营销、手机联系人与订阅管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_SLICKTEXT_API_KEY",
      description:
        "SlickText API 密钥作为 Bearer 令牌发送。在 SlickText 应用中，打开设置，然后 API 与 Webhooks，再 API 密钥以创建。官方设置指南：https://api.slicktext.com/docs/v2/overview。",
    },
  },
};
