import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Quaderno",
  description: "销售税计算与企业账单记录管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "QUADERNO_API_KEY",
      description:
        "Quaderno API 密钥，用于 HTTP 基本认证。在您的 Quaderno 账户中创建或查看 API 密钥：https://quadernoapp.com/users/api-keys",
    },
  },
};
