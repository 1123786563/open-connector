import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Weaviate",
  description: "用于语义搜索与结构化对象存储的向量数据库",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "WEAVIATE_API_KEY",
      description:
        "用于 Authorization: Bearer 头的 Weaviate API 密钥。对于 Weaviate Cloud，打开控制台后在集群访问设置中创建或管理：https://weaviate.io。",
    },
  },
};
