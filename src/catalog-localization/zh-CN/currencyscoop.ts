import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "CurrencyBeacon",
  description: "货币汇率、历史时序数据与金额换算",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CURRENCYBEACON_API_KEY",
      description:
        "CurrencyBeacon API 密钥，随 api_key 查询参数发送。可从 https://currencybeacon.com/account/dashboard 获取。",
    },
  },
};
