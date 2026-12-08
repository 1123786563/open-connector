import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Agility CMS",
  description: "支持多语言内容与页面管理的无头 CMS",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "AGILITY_CMS_API_KEY",
      description:
        "Agility CMS API 密钥，随 APIKey 请求头发送。可在 Agility CMS 实例的 API Keys 部分找到 API 密钥和实例 GUID：https://agilitycms.com/docs/developers/content-fetch-api",
    },
  },
};
