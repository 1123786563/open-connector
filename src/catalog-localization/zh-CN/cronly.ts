import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Cronly",
  description: "定时任务监控与项目监测配置",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "YOUR_CRONLY_API_TOKEN",
      description:
        "通过 Bearer 认证发送的 Cronly API 令牌。请在您的 Cronly 账号中创建或查看令牌，并遵循官方 API 指南：https://docs.cronly.app/api/how-to-use-the-api。",
    },
  },
};
