import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Neon",
  description: "无服务器 PostgreSQL 托管与数据库分支管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "napi_...",
      description:
        "Neon API 密钥，用于 Authorization Bearer 请求头。可在 Neon 控制台的账户设置 > API 密钥中创建：https://neon.com/docs/manage/api-keys",
    },
  },
};
