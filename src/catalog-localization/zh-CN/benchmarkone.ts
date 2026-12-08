import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "BenchmarkONE",
  description: "客户关系、联系人资料与跟进记录管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "BENCHMARKONE_API_KEY",
      description:
        "BenchmarkONE API 密钥，通过 api_key 查询参数传递。在 Account Settings > Data > API 下生成：https://help.benchmarkone.com/en/articles/2383067-api-documentation-for-advanced-users",
    },
  },
};
