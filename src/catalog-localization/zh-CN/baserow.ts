import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Baserow",
  description: "支持自定义表格与字段的无代码协作数据库",
  auth: {
    api_key: {
      label: "数据库令牌",
      placeholder: "baserow_database_token",
      description:
        "Baserow 数据库令牌，用于 Authorization Token 请求头。在工作区设置 > 数据库令牌中创建：https://baserow.io/user-docs/personal-api-tokens。",
    },
  },
};
