import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Anrok",
  description: "销售税与增值税合规、申报和对账",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sxxx/saxxx/secret.xxx",
      description:
        "Anrok API 密钥，随 Authorization Bearer 头发送。请在 Anrok 中创建或查看 API 密钥：https://app.anrok.com/-/api-keys。",
    },
  },
};
