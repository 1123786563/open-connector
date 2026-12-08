import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Goody",
  description: "支持选品与订单管理的商务礼赠服务",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "goody_...",
      description:
        "Goody API 密钥，在 Authorization Bearer 头中发送。请在 Goody 开发者模式和 API 设置中创建和管理密钥：https://developer.ongoody.com/introduction/developer-mode",
    },
  },
};
