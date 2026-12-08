import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Crypto APIs",
  description: "数字资产参考资料与加密货币汇率",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CRYPTO_APIS_API_KEY",
      description:
        "Crypto APIs API 密钥，通过 x-api-key 请求头发送。请在 Crypto APIs 仪表板中创建和管理 API 密钥：https://app.cryptoapis.io/login，详见 https://developers.cryptoapis.io/v-2.2024-12-12-175/RESTapis/general-information/authentication。",
    },
  },
};
