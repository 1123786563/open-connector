import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Valyu",
  description: "跨网页、学术、金融与专有来源检索",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "vly-...",
      description:
        "Valyu API 密钥，在 X-API-Key 请求头中发送。可在 Valyu 平台 API 密钥页面创建或复制密钥：https://platform.valyu.ai/user/account/apikeys",
    },
  },
};
