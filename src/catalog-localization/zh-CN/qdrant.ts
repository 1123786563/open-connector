import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Qdrant Cloud",
  description: "支持相似度搜索与条件检索的向量数据库",
  auth: {
    custom_credential: {
      fields: {
        clusterUrl: {
          label: "集群 URL",
          placeholder: "https://your-cluster.cloud.qdrant.io",
          description: "Qdrant Cloud 集群的 HTTPS REST URL。仅支持官方 cloud.qdrant.io 端点，端口为 443 或 6333。",
        },
        apiKey: {
          label: "API 密钥",
          placeholder: "您的 Qdrant Cloud 数据库 API 密钥",
          description:
            "具有目标集合访问权限的 Qdrant Cloud 数据库 API 密钥。在 Qdrant Cloud 控制台中创建或管理数据库 API 密钥：https://cloud.qdrant.io/",
        },
      },
    },
  },
};
