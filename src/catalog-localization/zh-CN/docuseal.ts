import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "DocuSeal",
  description: "基于模板的电子签名与签署请求管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DOCUSEAL_API_KEY",
      description:
        "DocuSeal API 密钥，随 X-Auth-Token 请求头发送。从 DocuSeal API 设置页面创建或复制：https://www.docuseal.com/docs/api",
    },
  },
};
