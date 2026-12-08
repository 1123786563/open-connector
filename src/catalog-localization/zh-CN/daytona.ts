import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Daytona",
  description: "隔离开发沙箱与运行环境管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DAYTONA_API_KEY",
      description:
        "Daytona 组织 API 密钥，作为 Bearer 令牌发送。可在 Daytona 仪表板创建：https://app.daytona.io/dashboard/keys",
    },
  },
};
