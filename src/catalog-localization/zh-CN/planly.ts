import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Planly",
  description: "社交媒体排期与内容发布管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "Planly API 密钥",
      description: "在设置 > 安全中创建 Planly API 密钥：https://app.planly.com/settings/account/security",
    },
  },
};
