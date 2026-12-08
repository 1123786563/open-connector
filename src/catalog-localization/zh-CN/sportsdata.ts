import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SportsDataIO",
  description: "体育赛事、赛程、实时比分与比赛结果",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SPORTSDATAIO_API_KEY",
      description:
        "SportsDataIO API 密钥，在 Ocp-Apim-Subscription-Key 请求头中发送。在 https://sportsdata.io/developers 获取试用、重放或开发者密钥。",
    },
  },
};
