import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Scrapfly",
  description: "网页抓取基础设施与提取监控工具",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SCRAPFLY_API_KEY",
      description:
        "Scrapfly API 密钥，用作 key 查询参数。在 Scrapfly 项目仪表板中找到项目 API 密钥：https://scrapfly.io/dashboard/project。",
    },
  },
};
