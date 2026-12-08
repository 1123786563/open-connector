import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SerpApi",
  description: "网页、新闻与地图的结构化搜索结果",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SERPAPI_API_KEY",
      description: "SerpApi API 密钥，作为 api_key 查询参数传递。在 https://serpapi.com/manage-api-key 找到或管理。",
    },
  },
};
