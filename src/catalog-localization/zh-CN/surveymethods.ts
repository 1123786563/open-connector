import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SurveyMethods",
  description: "在线问卷创建、分发与受众管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_API_KEY",
      description:
        "SurveyMethods API 密钥，用于 REST API 请求认证。在 SurveyMethods 中，打开 My Account，选择 API 标签，在 API Key Management 下生成或查看密钥：https://app.surveymethods.com/。",
    },
  },
};
