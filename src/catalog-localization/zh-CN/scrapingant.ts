import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ScrapingAnt",
  description: "渲染网页获取与结构化内容提取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SCRAPINGANT_API_KEY",
      description:
        "作为 x-api-key 查询参数发送的 ScrapingAnt API 密钥。可在 ScrapingAnt 控制台创建或复制：https://app.scrapingant.com/dashboard",
    },
  },
};
