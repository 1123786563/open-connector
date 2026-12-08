import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Spider Cloud",
  description: "网页爬取、搜索与页面内容提取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SPIDER_API_KEY",
      description: "Spider Cloud API 密钥，作为 Bearer 令牌发送。在 https://spider.cloud/api-keys 创建或管理密钥。",
    },
  },
};
