import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Sendlane",
  description: "客户联系人列表与受众细分的营销自动化",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "sendlane_api_token",
      description:
        "Sendlane API V2 令牌，作为 Bearer 令牌发送。在 Sendlane 的账户 > API > Sendlane API V2 > + API 令牌中创建：https://help.sendlane.com/articles/2926021992-how-to-integrate-loop-subscriptions-and-sendlane。",
    },
  },
};
