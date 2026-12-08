import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ScrapeGraphAI",
  description: "使用 AI 抓取网页并提取结构化数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sgai-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
      description:
        "ScrapeGraphAI API 密钥，在 SGAI-APIKEY 请求头中发送。从 https://scrapegraphai.com/dashboard 创建或轮换密钥。",
    },
  },
};
