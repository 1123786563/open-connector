import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "API-SPORTS",
  description: "体育赛程、球队统计与赛事数据查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "api_sports_api_key",
      description:
        "随 x-apisports-key 头发送的 API-SPORTS API 密钥。注册并从官方 API-SPORTS 仪表板管理：https://api-sports.io/。",
    },
  },
};
