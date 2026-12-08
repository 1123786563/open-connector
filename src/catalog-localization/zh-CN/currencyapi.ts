import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "currencyapi",
  description: "最新及历史货币汇率查询与换算",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CURRENCYAPI_API_KEY",
      description: "currencyapi API 密钥，随 apikey 请求头发送。可从 https://app.currencyapi.com/dashboard 获取。",
    },
  },
};
