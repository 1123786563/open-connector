import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Semrush",
  description: "基于域名指标与关键词分析的 SEO 研究",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SEMRUSH_API_KEY",
      description:
        "作为 key 查询参数传递的 Semrush API 密钥。在 订阅信息 > API 单位 中查找：https://www.semrush.com/accounts/subscription-info/api-units/",
    },
  },
};
