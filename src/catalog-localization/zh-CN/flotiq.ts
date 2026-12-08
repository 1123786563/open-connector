import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Flotiq",
  description: "面向网站与应用的无头结构化内容管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "FLOTIQ_API_KEY",
      description:
        "在 Flotiq 面板的 API Keys 页面获取应用或限定权限的密钥：https://flotiq.com/docs/API/。请使用读写密钥，或授予所需的内容类型操作权限。通过 X-AUTH-TOKEN 发送。",
    },
  },
};
