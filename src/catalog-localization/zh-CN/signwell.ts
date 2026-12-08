import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SignWell",
  description: "电子签名、文档模板与签署提醒",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "signwell_api_key",
      description:
        "SignWell API 密钥，用于 X-Api-Key 请求头。按照官方入门文档从 Settings -> API 获取：https://developers.signwell.com/reference/getting-started-with-your-api-1",
    },
  },
};
