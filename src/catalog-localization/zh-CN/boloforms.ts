import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "BoloForms",
  description: "电子签署、文档模板与数字表单",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "boloforms_api_key",
      description:
        "BoloForms API 密钥，随 x-api-key 请求头发送。可在 BoloForms API 密钥设置页面生成或复制：https://signature.boloforms.com/settings?copyKey=true&subType=APIKEY&type=DEV_SEC",
    },
  },
};
