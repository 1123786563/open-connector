import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SafetyCulture",
  description: "工作场所检查、情况记录与整改追踪",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "SAFETYCULTURE_API_TOKEN",
      description:
        "SafetyCulture API 令牌，作为 Bearer 令牌发送。请在 SafetyCulture Web 应用中创建或管理 API 令牌，或参考官方身份验证指南：https://developer.safetyculture.com/reference/authentication。",
    },
  },
};
