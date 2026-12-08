import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Apollo",
  description: "潜客研究、CRM 管理与销售外联",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "APOLLO_API_KEY",
      description:
        "通过 x-api-key 头发送的 Apollo API 密钥。在 https://docs.apollo.io/docs/create-api-key 创建主 API 密钥。接口访问还取决于 Apollo 套餐。",
    },
  },
};
