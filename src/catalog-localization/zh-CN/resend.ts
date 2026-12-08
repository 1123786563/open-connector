import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Resend",
  description: "应用通知与事务邮件发送服务",
  auth: {
    api_key: {
      label: "API 密钥",
      description:
        "Resend API 密钥，用于 Authorization Bearer 请求头。从 https://resend.com/docs/dashboard/api-keys/introduction 创建或管理。",
    },
  },
};
