import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Retell AI",
  description: "AI 语音助手与通话活动分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "RETELL_API_KEY",
      description:
        "Retell AI API 密钥，在 Authorization Bearer 请求头中发送。在 Retell 仪表板的设置 > API 密钥中创建和管理 API 密钥：https://docs.retellai.com/accounts/manage-api-keys。",
    },
  },
};
