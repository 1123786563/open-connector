import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Placekey",
  description: "标准化地点标识与位置数据匹配",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "pk_live_...",
      description:
        "Placekey API 密钥，与 apikey 请求头一起使用。从 Placekey 开发者门户仪表板生成：https://docs.placekey.io/documentation/api-overview/authentication。",
    },
  },
};
