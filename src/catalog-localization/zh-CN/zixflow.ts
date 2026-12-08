import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Zixflow",
  description: "基于可配置数据集合的客户关系管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "ZIXFLOW_API_TOKEN",
      description:
        "Zixflow API 令牌，用于 Authorization Bearer 请求头。可在工作区设置的 Developer > API Keys 下创建：https://docs.zixflow.com/api-reference/introduction。",
    },
  },
};
