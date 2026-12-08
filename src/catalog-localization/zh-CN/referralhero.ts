import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ReferralHero",
  description: "推荐营销活动、参与者追踪与奖励管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "REFERRALHERO_API_TOKEN",
      description:
        "ReferralHero API 令牌作为 Bearer 令牌发送。可在 ReferralHero 仪表盘 > 账户 > API 中找到；官方设置说明见 https://support.referralhero.com/integrate/rest-api。",
    },
  },
};
