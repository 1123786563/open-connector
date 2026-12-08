import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Omnisend",
  description: "电商邮件营销与客户受众分群",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "OMNISEND_API_KEY",
      description:
        "Omnisend API 密钥，用于 Authorization: Omnisend-API-Key 请求头。在 Omnisend 的 API 密钥部分创建或管理：https://app.omnisend.com/integrations/api-keys。",
    },
  },
};
