import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "BALLDONTLIE World Cup",
  description: "世界杯赛程、排名与球队比赛统计",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "BALLDONTLIE_API_KEY",
      description:
        "在 Authorization 头中发送的 BALLDONTLIE API 密钥。创建免费账户并从官方 BALLDONTLIE 仪表板查看您的 API 密钥：https://www.balldontlie.io/。",
    },
  },
};
