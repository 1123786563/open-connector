import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "CollegeFootballData",
  description: "大学橄榄球队伍、赛程、场地与比赛统计",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "COLLEGE_FOOTBALL_DATA_API_KEY",
      description:
        "CollegeFootballData API 密钥，作为 Bearer 令牌发送。请从官方密钥页面获取免费密钥：https://collegefootballdata.com/key",
    },
  },
};
