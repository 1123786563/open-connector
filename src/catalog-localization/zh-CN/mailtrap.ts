import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mailtrap",
  description: "应用邮件测试与生产投递服务",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "mailtrap_api_token",
      description:
        "Mailtrap API 令牌，与 Authorization Bearer 请求头一起使用。在“设置 > API 令牌”中创建或管理：https://docs.mailtrap.io/email-api-smtp/setup/api-tokens/。",
    },
  },
};
