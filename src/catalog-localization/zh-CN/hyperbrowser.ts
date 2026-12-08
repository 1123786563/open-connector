import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Hyperbrowser",
  description: "网页搜索、页面提取与站点抓取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "hb_...",
      description:
        "Hyperbrowser API 密钥，用于 x-api-key 头。从 Hyperbrowser 仪表盘快速入门页面创建或复制：https://app.hyperbrowser.ai/quickstart。",
    },
  },
};
