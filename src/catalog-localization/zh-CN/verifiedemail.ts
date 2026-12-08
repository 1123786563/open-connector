import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "VerifiedEmail",
  description: "支持批量列表处理的电子邮件地址验证",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "VERIFIEDEMAIL_API_KEY",
      description:
        "通过 Authorization Bearer 请求头发送的 VerifiedEmail API 密钥。在 VerifiedEmail 仪表板中创建或管理 API 密钥：https://app.verified.email/apikeys",
    },
  },
};
