import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Waitwhile",
  description: "跨门店的客户候位与预约管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "waitwhile_api_key",
      description:
        "在 Waitwhile 的 Integrations Settings 创建 API 密钥：https://developers.waitwhile.com/docs/api-keys。密钥只能访问所属用户有权限的地点。",
    },
  },
};
