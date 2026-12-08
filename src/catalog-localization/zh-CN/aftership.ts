import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "AfterShip",
  description: "多承运商物流追踪与购后配送进度管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "AFTERSHIP_API_KEY",
      description:
        "AfterShip API 密钥，用于 as-api-key 请求头。在 AfterShip 组织设置中创建或管理 API 密钥：https://admin.aftership.com/settings/api-keys",
    },
  },
};
