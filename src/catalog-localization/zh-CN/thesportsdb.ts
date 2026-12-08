import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TheSportsDB",
  description: "球队、球员、联赛与赛事的体育数据",
  auth: {
    api_key: {
      label: "Premium API 密钥",
      description:
        "升级 Premium 后，从 TheSportsDB 个人主页复制 API 密钥：https://www.thesportsdb.com/docs_api。V2 通过 X-API-KEY 请求头发送 Premium 密钥，不支持 V1 免费密钥。",
    },
  },
};
