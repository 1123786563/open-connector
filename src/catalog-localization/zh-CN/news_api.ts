import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "News API",
  description: "新闻文章搜索、头条与来源发现",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "NEWS_API_KEY",
      description: "News API 密钥，用于 X-Api-Key 请求头。在 https://newsapi.org/register 注册获取。",
    },
  },
};
