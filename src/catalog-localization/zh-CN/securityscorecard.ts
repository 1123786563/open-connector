import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SecurityScorecard",
  description: "企业网络安全评级与第三方风险监控",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "SECURITYSCORECARD_API_TOKEN",
      description:
        "在 My Settings > API 生成令牌：https://platform.securityscorecard.io/#/settings/api。需要支持 API 的付费套餐，通过 Authorization: Token <token> 发送。",
    },
  },
};
