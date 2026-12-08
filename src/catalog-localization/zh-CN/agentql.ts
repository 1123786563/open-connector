import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "AgentQL",
  description: "通过自然语言查询提取网页结构化数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "AGENTQL_API_KEY",
      description: "用于 X-API-Key 头的 AgentQL API 密钥。可从 AgentQL 开发者仪表板获取：https://dev.agentql.com。",
    },
  },
};
