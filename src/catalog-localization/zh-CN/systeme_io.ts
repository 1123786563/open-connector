import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Systeme.io",
  description: "在线营销工具与联系人及受众管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SYSTEME_IO_API_KEY",
      description: "Systeme.io API 密钥，通过 X-API-Key 请求头传递。可在 Systeme.io 账户设置中创建和管理 API 密钥。",
    },
  },
};
