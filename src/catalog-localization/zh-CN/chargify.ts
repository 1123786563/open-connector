import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Maxio Advanced Billing",
  description: "订阅计费与客户、产品账户管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MAXIO_API_KEY",
      description:
        "Maxio Advanced Billing API 密钥，用作 HTTP 基本认证用户名。在“配置 > 集成 > API 密钥”下创建密钥：https://docs.maxio.com/hc/en-us/articles/24294819360525-Advanced-Billing-API-Keys",
    },
  },
};
