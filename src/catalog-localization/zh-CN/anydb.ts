import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "AnyDB",
  description: "用于管理结构化业务记录的团队数据库",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ANYDB_API_KEY",
      description:
        "AnyDB API 密钥，随 x-anydb-api-key 头发送。请从 AnyDB 个人资料的集成选项卡复制：https://www.anydb.com/support/integrations/typescript-sdk/。",
    },
  },
};
