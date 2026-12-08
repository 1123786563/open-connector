import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Conductor",
  description: "网站监测、技术问题与搜索表现分析",
  auth: {
    api_key: {
      label: "报告 API 令牌",
      placeholder: "CONDUCTOR_REPORTING_API_TOKEN",
      description:
        "在 Authorization 标头中发送的 Conductor Monitoring 报告 API 令牌。在 Conductor Monitoring 的账户 > 集成令牌下找到：https://support.conductor.com/en_US/conductor-monitoring-apis/conductor-monitoring-reporting-api",
    },
  },
};
