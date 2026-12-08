import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Gleap",
  description: "客户反馈、支持工单与问题报告",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "gleap_api_key",
      description:
        "Gleap API 密钥，随 Authorization Bearer 头发送。可在 项目设置 > 安全 > API 密钥 中创建或查看：https://docs.gleap.io/documentation/server/api-overview。",
    },
  },
};
