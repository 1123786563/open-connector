import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TiDB Cloud",
  description: "分布式 SQL 数据库托管与云集群管理",
  auth: {
    custom_credential: {
      fields: {
        publicKey: {
          label: "公钥",
          placeholder: "您的 TiDB Cloud API 公钥",
          description:
            "TiDB Cloud API 公钥，用作 HTTP Digest 用户名。在 TiDB Cloud API 密钥中创建或查看组织 API 密钥：https://tidbcloud.com/org-settings/api-keys。",
        },
        privateKey: {
          label: "私钥",
          placeholder: "您的 TiDB Cloud API 私钥",
          description:
            "TiDB Cloud API 私钥，用作 HTTP Digest 密码。TiDB Cloud 仅在创建 API 密钥时显示私钥：https://docs.pingcap.com/tidbcloud/api/v1beta1/serverless/#section/Authentication/API-Key-Management。",
        },
      },
    },
  },
};
