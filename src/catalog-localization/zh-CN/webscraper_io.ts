import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "WebScraper.io",
  description: "基于可配置站点地图与选择器的云端网页抓取",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "WEBSCRAPER_IO_API_TOKEN",
      description:
        "Web Scraper Cloud API 令牌，作为 api_token 查询参数传递。登录后可在 Web Scraper Cloud API 页面获取：https://cloud.webscraper.io/api",
    },
  },
};
