import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "GrowSurf",
  description: "推荐营销计划与参与者奖励管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_API_KEY",
      description:
        "在 https://app.growsurf.com/settings#api-keys 创建 API 密钥，授予目标项目和所需操作权限，并包含用于连接验证的 team:read 权限。REST API 需要符合要求的 GrowSurf 套餐。",
    },
  },
};
