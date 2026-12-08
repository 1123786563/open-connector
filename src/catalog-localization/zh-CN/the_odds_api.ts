import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "The Odds API",
  description: "体育赛事赔率与实时比分数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "the_odds_api_key",
      description:
        "作为 apiKey 查询参数发送的 The Odds API 密钥。创建账户并在选择使用计划后从 The Odds API 仪表板查看密钥：https://the-odds-api.com/#get-access",
    },
  },
};
