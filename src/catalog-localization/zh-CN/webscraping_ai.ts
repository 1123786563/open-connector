import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "WebScraping.AI",
  description: "渲染网页内容获取与指定区域提取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "WEBSCRAPING_AI_API_KEY",
      description:
        "WebScraping.AI API 密钥，作为 api_key 查询参数发送。从 WebScraping.AI 仪表板创建或查看：https://webscraping.ai/dashboard",
    },
  },
};
