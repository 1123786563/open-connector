import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "CoinMarketCap",
  description: "加密货币市场列表、报价与全球指标",
  auth: {
    api_key: {
      label: "Pro API 密钥",
      placeholder: "coinmarketcap_pro_api_key",
      description:
        "CoinMarketCap Pro API 密钥，用于 X-CMC_PRO_API_KEY 请求头。请在 pro.coinmarketcap.com 注册以获取，详见 https://coinmarketcap.com/api/documentation/。",
    },
  },
};
