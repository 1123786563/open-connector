import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "New Relic",
  description: "应用性能监控与基础设施可观测性",
  auth: {
    api_key: {
      label: "用户密钥",
      placeholder: "Your New Relic user key",
      description:
        "New Relic 用户密钥，用于 NerdGraph 和受支持的 REST API 请求的 Api-Key 头。从官方 API 密钥页面管理用户密钥：https://docs.newrelic.com/docs/apis/intro-apis/new-relic-api-keys/。",
    },
  },
};
