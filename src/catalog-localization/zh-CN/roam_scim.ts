import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Roam SCIM",
  description: "SCIM 用户配置与分组成员管理",
  auth: {
    api_key: {
      label: "SCIM Bearer Token",
      placeholder: "ROAM_SCIM_BEARER_TOKEN",
      description:
        "Roam SCIM Bearer 令牌，在 Authorization 请求头中发送。在 Roam 管理 > 技术设置中启用 SCIM 以生成令牌：https://ro.am/s/。",
    },
  },
};
