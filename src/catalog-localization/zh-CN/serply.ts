import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Serply",
  description: "结构化 Google 网页、新闻、视频与学术搜索",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SERPLY_API_KEY",
      description: "Serply API 密钥，在 X-Api-Key 请求头中发送。在 Serply 仪表板中查看和管理：https://app.serply.io。",
    },
  },
};
