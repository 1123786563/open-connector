import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Datadog",
  description: "基础设施监控、指标查询与运维可观测性",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DATADOG_API_KEY",
      description:
        "Datadog API 密钥，用于 API 请求。可在组织设置中创建或查看 API 密钥：https://docs.datadoghq.com/account_management/api-app-keys/",
    },
  },
};
