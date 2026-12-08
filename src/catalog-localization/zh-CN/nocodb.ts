import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "NocoDB",
  description: "面向结构化数据库与表格的电子表格式协作",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "nc_pat_...",
      description:
        "NocoDB API 令牌，通过 xc-token 头发送。从 NocoDB 账户设置中创建或复制个人 API 令牌：https://docs.nocodb.com/product-docs/account-settings/api-tokens。",
    },
  },
};
