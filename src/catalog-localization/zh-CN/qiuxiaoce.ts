import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "球小策",
  description: "足球赛程、比分、技术统计与联赛积分榜",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_API_KEY",
      description: "登录 https://www.qiuxiaoce.com/data-account/ 复制 API 密钥。数据查询消耗预付点数，余额查询免费。",
    },
  },
};
