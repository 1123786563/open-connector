import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "HackerRank Work",
  description: "技术招聘测评与候选人评估记录",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "hackerrank_api_key",
      description:
        "用于 Authorization Bearer 头的 HackerRank Work 个人访问令牌。从 HackerRank API 设置页面创建和管理令牌：https://hackerrank.com/x/settings/api。",
    },
  },
};
