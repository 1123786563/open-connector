import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "MongoDB Atlas 管理",
  description: "托管 MongoDB 项目与数据库集群管理",
  auth: {
    api_key: {
      label: "API 公钥",
      placeholder: "MONGODB_ATLAS_PUBLIC_KEY",
      description:
        "用作 Digest 用户名的 MongoDB Atlas API 公钥。在 Atlas 的“组织访问管理器 > API 密钥”下创建或查看 API 密钥：https://www.mongodb.com/docs/atlas/configure-api-access/",
    },
  },
};
