import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "CoinGecko",
  description: "加密货币价格、历史行情与链上指标",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CoinGecko API key",
      description:
        "在 CoinGecko 开发者控制台创建 Demo 或 Pro API 密钥：https://www.coingecko.com/en/developers/dashboard#api-keys，并选择对应套餐。",
    },
  },
};
