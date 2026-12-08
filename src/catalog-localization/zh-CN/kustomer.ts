import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Kustomer",
  description: "客户支持关系与统一客户档案",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "KUSTOMER_API_KEY",
      description:
        "以 Bearer 令牌形式发送的 Kustomer API 密钥。请使用具有客户相关端点权限的 Kustomer API 令牌；参见 API 介绍：https://help.kustomer.com/api-introduction-BkwVN42zM。",
    },
  },
};
