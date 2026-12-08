import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Payhip",
  description: "数字商品店铺、折扣与许可管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "payhip_api_key",
      description:
        "Payhip API 密钥，在优惠券端点的 payhip-api-key 头中发送。在 Payhip 仪表板 > 设置 > 高级中找到：https://payhip.com/support/api。",
    },
  },
};
