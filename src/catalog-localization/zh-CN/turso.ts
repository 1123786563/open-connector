import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Turso",
  description: "兼容 SQLite 的云端 SQL 数据库与分布式托管",
  auth: {
    api_key: {
      label: "平台 API 令牌",
      placeholder: "eyJ...",
      description:
        "Turso 平台 API 令牌，用于 Authorization Bearer 标头。使用 `turso auth api-tokens mint <name>` 创建，详见文档：https://docs.turso.tech/cli/auth/api-tokens/mint",
    },
  },
};
