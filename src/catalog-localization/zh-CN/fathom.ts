import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Fathom Analytics",
  description: "网站访客分析、事件与汇总报告",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "FATHOM_API_TOKEN",
      description:
        "Fathom Analytics API 令牌，用于 Authorization: Bearer <token> 请求头。请在 https://app.usefathom.com/api 的设置 > API 中创建。",
    },
  },
};
