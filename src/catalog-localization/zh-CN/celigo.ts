import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Celigo",
  description: "业务应用集成流程与数据同步",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "celigo_api_token",
      description:
        "Celigo API 令牌，用于 Authorization Bearer 请求头。可在 integrator.io API 令牌中创建或管理：https://docs.celigo.com/hc/en-us/articles/360019782431-API-tokens",
    },
  },
};
