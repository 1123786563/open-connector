import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Adyen",
  description: "企业支付处理与商户账户管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ADYEN_API_KEY",
      description:
        "Adyen Management API 密钥，通过 X-API-Key 请求头发送。在 Adyen Customer Area 中生成或查看 API 密钥：https://docs.adyen.com/development-resources/api-credentials#generate-api-key",
    },
  },
};
