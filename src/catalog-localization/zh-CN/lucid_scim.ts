import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Lucid SCIM",
  description: "可视化协作服务的用户与团队预配",
  auth: {
    api_key: {
      label: "SCIM Bearer 令牌",
      placeholder: "LUCID_SCIM_BEARER_TOKEN",
      description:
        "在 Authorization 头中发送的 Lucid SCIM Bearer 令牌。在 Lucid Admin 的应用集成 > SCIM（用于管理员管理）或 SCIM（用于内容访问）下生成：https://lucid.app/teams#/apps/integrations-general/scim-for-admin-management",
    },
  },
};
