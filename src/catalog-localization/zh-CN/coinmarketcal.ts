import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "CoinMarketCal",
  description: "加密货币项目事件与市场活动日历",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "COINMARKETCAL_API_KEY",
      description:
        "CoinMarketCal API 密钥，通过 x-api-key 请求头发送。请从官方 API 网站申请 API 访问权限：https://coinmarketcal.com/en/api。",
    },
  },
};
