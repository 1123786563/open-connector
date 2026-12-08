import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Nylas",
  description: "面向应用的统一邮件与日历集成",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "NYLAS_API_KEY",
      description:
        "Nylas API 密钥，用于 Authorization Bearer 头。在 Nylas 仪表盘中创建或查看 API 密钥：https://dashboard-v3.nylas.com/developer/api-keys。",
    },
  },
};
