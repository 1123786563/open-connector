import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "lexoffice",
  description: "企业记账、客户联系人与发票记录",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "lexoffice_api_key",
      description:
        "Lexoffice Public API 密钥，通过 Authorization: Bearer 请求头发送。在 Lexoffice 开发者区域创建或查看：https://app.lexware.de/addons/public-api",
    },
  },
};
