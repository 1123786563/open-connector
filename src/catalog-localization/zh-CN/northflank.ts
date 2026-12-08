import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Northflank",
  description: "云应用部署与基础设施服务管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "NORTHFLANK_API_TOKEN",
      description:
        "Northflank API 令牌，作为 Bearer 令牌发送。从 https://app.northflank.com/s/account/api/tokens 创建一个。",
    },
  },
};
