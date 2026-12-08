import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "MarketTime",
  description: "批发交易、供应商目录与订单记录",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MARKETTIME_API_KEY",
      description:
        "MarketTime 公共 API 密钥，作为 x-api-key 发送。可在“账单与付款 > API 密钥”中生成：https://support.markettime.com/hc/en-us/articles/43441619857947-Generating-an-API-Key-for-your-MarketTime-Account",
    },
  },
};
