import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Pinecone",
  description: "向量数据库存储与语义相似性搜索",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PINECONE_API_KEY",
      description:
        "Pinecone API 密钥，与 Api-Key 请求头一起使用。在 Pinecone 控制台中创建或查看 API 密钥：https://app.pinecone.io/organizations/-/projects。",
    },
  },
};
