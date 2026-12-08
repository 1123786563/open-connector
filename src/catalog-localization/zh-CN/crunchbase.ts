import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Crunchbase",
  description: "企业情报、融资研究与收购记录",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CRUNCHBASE_API_KEY",
      description:
        "通过 X-cb-user-key 请求头发送的 Crunchbase API 密钥。注册 Crunchbase Data 后，API 密钥将通过电子邮件发送；如果丢失，请联系 api@crunchbase.com：https://data.crunchbase.com/docs/using-the-api。",
    },
  },
};
