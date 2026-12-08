import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "GeoEval",
  description: "跨 AI 平台采集回答、引用、商品和录屏",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "geo_live_...",
      description:
        "在 https://console.geoeval.com/api-keys 创建生产 API 密钥。GeoEval 使用独立账号；请复制创建时仅显示一次的 API 密钥，而非回调签名密钥。",
    },
  },
};
