import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "MrScraper",
  description: "网页 HTML、Markdown、结构化数据抽取与站点 URL 发现",
  auth: {
    api_key: {
      label: "API Token",
      placeholder: "MRSCRAPER_API_TOKEN",
      description: "在 https://app.mrscraper.com/api-tokens 创建 API token 并复制到此处，用于抓取请求与账户验证。",
    },
  },
};
