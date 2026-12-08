import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ZeroTier",
  description: "跨地点连接设备的虚拟网络",
  auth: {
    custom_credential: {
      fields: {
        apiVersion: {
          label: "API 版本",
          placeholder: "v2",
          description:
            "v1 使用 Legacy Central（api.zerotier.com）的个人 token；v2 使用 New Central（central.zerotier.com）的服务账号 API key。",
        },
        apiKey: {
          label: "API 令牌",
          placeholder: "your_zerotier_token",
          description:
            "v1：在 Legacy Central 的 Account > API Access Tokens 创建个人令牌。v2：在 New Central 的组织 > Service Accounts 创建服务账号密钥，密钥仅显示一次。",
        },
        orgId: {
          label: "组织 ID",
          placeholder: "c0341f5c-...",
          description: "仅用于 v2：作为网络、网络组列表和组织查询的默认组织。其他组织操作显式传入 orgId；v1 留空。",
        },
      },
    },
  },
};
