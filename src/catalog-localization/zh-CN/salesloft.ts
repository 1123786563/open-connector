import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Salesloft",
  description: "通过客户信息与触达节奏管理销售沟通",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SALESLOFT_API_KEY",
      description:
        "作为 Authorization Bearer 令牌发送的 Salesloft API 密钥。请在 Salesloft 账户 > 您的应用程序 > API 密钥中创建或查看：https://accounts.salesloft.com/oauth/applications",
    },
  },
};
