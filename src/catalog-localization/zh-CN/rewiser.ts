import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Rewiser",
  description: "收入支出追踪与分类交易记录管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "rwsk_live_...",
      description:
        "Rewiser API 密钥，作为 Bearer 令牌发送。登录 https://app.rewiser.io，打开“设置 > API 密钥”以生成一个。",
    },
  },
};
