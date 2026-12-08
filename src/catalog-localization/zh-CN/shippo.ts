import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Shippo",
  description: "多承运商寄件、包裹管理与物流追踪",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "SHIPPO_API_TOKEN",
      description:
        "用于 Authorization: ShippoToken 请求头的 Shippo API 令牌。可在 Shippo API 设置中创建或查看令牌：https://app.goshippo.com/settings/api/。",
    },
  },
};
