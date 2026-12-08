import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Uniswap API",
  description: "去中心化代币兑换报价与交易准备",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "UNISWAP_API_KEY",
      description: "Uniswap 交易 API 密钥，通过 x-api-key 标头发送。从官方 Uniswap 开发者门户创建或管理交易 API 密钥。",
    },
  },
};
