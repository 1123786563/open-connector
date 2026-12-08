import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ScrapingBee",
  description: "支持渲染与提取规则的网页抓取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SCRAPINGBEE_API_KEY",
      description:
        "通过 api_key 查询参数传递的 ScrapingBee API 密钥。可在您的 API 密钥页面找到：https://dashboard.scrapingbee.com/account/manage/api_key",
    },
  },
};
