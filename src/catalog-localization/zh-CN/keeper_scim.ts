import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Keeper SCIM",
  description: "密码管理中的企业用户与团队预配",
  auth: {
    api_key: {
      label: "SCIM Bearer 令牌",
      placeholder: "KEEPER_SCIM_BEARER_TOKEN",
      description:
        "Keeper SCIM Bearer 令牌，在 Authorization 请求头中发送。可在 Keeper 管理控制台的 SCIM 预配设置页面生成：https://docs.keeper.io/enterprise-guide/user-and-team-provisioning/automated-provisioning-with-scim/using-scim-api-provisioning",
    },
  },
};
