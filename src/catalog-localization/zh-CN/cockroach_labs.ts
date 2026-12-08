import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Cockroach Labs",
  description: "分布式 SQL 数据库集群与云端管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ccdb_live_...",
      description:
        "与 Authorization Bearer 请求头一起使用的 CockroachDB Cloud API 密钥。请在 CockroachDB Cloud 控制台中创建或管理服务账户 API 密钥：https://www.cockroachlabs.com/docs/cockroachcloud/managing-access。",
    },
  },
};
