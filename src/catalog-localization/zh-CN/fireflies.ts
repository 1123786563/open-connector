import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Fireflies",
  description: "会议转写、摘要与会话知识搜索",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "fireflies_api_key",
      description: "Fireflies API 密钥，通过 Authorization Bearer 请求头发送到 GraphQL 端点。",
    },
  },
};
