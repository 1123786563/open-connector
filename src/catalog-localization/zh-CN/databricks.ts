import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Databricks",
  description: "共享数据处理、分析与机器学习工作空间",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "dapi...",
      description:
        "Databricks 个人访问令牌，用于 Authorization Bearer 请求头。可从 Databricks 工作区创建，详见 https://docs.databricks.com/en/dev-tools/auth/pat.html。",
    },
  },
};
