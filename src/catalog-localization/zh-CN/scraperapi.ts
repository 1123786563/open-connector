import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ScraperAPI",
  description: "支持浏览器渲染与地区选择的网页抓取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SCRAPERAPI_API_KEY",
      description:
        "作为 api_key 查询参数传递的 ScraperAPI API 密钥。可在 ScraperAPI 控制台的 API 密钥页面找到：https://dashboard.scraperapi.com/account",
    },
  },
};
