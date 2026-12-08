import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "football-data.org",
  description: "足球赛事、赛程、积分榜与球队统计",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "FOOTBALL_DATA_API_TOKEN",
      description:
        "football-data.org API 令牌，通过 X-Auth-Token 请求头发送。请在官方客户端区域注册并管理您的令牌：https://www.football-data.org/client/register",
    },
  },
};
