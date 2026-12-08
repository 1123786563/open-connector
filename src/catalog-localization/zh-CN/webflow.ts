import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Webflow",
  description: "可视化网站设计与结构化内容管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "WEBFLOW_API_TOKEN",
      description:
        "作为 Bearer 令牌发送的 Webflow Data API 令牌。从 Webflow 应用与集成中创建或管理 API 令牌：https://app.webflow.com/dashboard/apps。",
    },
  },
};
