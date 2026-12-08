import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Permit.io",
  description: "应用授权、角色与租户访问管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "permit_key_...",
      description:
        "Permit.io API 密钥，作为 Bearer 令牌发送。从 https://app.permit.io 的项目屏幕或活动环境菜单中复制环境密钥。",
    },
  },
};
