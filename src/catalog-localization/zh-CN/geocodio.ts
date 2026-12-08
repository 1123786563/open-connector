import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Geocodio",
  description: "地址地理编码与坐标反向查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "GEOCODIO_API_KEY",
      description: "Geocodio API 密钥，用作 api_key 查询参数。可在 https://dash.geocod.io/apikey 创建或管理。",
    },
  },
};
