import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "BoxHero",
  description: "商品属性、库位与库存数量跟踪",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "BOXHERO_API_TOKEN",
      description: "BoxHero API 令牌，随 Authorization Bearer 请求头发送。可在 BoxHero Web 应用中的设置 > 集成中生成。",
    },
  },
};
