import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "World News API",
  description: "新闻文章搜索与主题新闻聚合",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "WORLD_NEWS_API_KEY",
      description:
        "随 x-api-key 请求头发送的 World News API 密钥。创建账户并从 https://worldnewsapi.com/console/ 的控制台获取密钥。",
    },
  },
};
