import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Chargebee",
  description: "周期性账单、订阅管理与产品定价",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CHARGEBEE_API_KEY",
      description:
        "Chargebee API 密钥，用作 HTTP 基本认证用户名，密码为空。在 Chargebee 管理控制台中创建或查看密钥：https://www.chargebee.com/docs/api_keys.html",
    },
  },
};
