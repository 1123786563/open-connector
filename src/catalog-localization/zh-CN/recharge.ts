import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Recharge",
  description: "电商订阅管理与客户周期性计费",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "recharge_api_token",
      description:
        "Recharge API 令牌，用于 X-Recharge-Access-Token 请求头。在 Recharge 商家门户的工具和应用 > API 令牌中创建：https://docs.getrecharge.com/docs/recharge-api-key。",
    },
  },
};
