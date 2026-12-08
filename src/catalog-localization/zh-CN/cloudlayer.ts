import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "cloudlayer.io",
  description: "通过 HTML、网页与数据模板生成 PDF",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "cl_live_...",
      description:
        "通过 X-API-Key 头发送的 cloudlayer.io API 密钥。请在官方 cloudlayer.io 仪表板中查找和管理您的密钥：https://beta-app.cloudlayer.io",
    },
  },
};
