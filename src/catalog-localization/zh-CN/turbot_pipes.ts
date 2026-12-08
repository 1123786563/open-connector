import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Turbot Pipes",
  description: "跨云服务与已连接数据源的 SQL 查询",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "TURBOT_PIPES_TOKEN",
      description:
        "Turbot Pipes API 令牌，作为 Bearer 令牌发送。从 Turbot Pipes 个人资料中创建或管理令牌：https://turbot.com/pipes/docs/profile#tokens。",
    },
  },
};
