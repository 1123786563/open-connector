import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "PagerDuty",
  description: "事件响应、运维告警与值班管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "pdus+...",
      description:
        "PagerDuty REST API 令牌，用于 Authorization Token 头。从 PagerDuty 集成 > API 访问密钥中创建或查看 REST API 令牌：https://support.pagerduty.com/main/docs/api-access-keys。",
    },
  },
};
