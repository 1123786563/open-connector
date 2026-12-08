import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "IQAir AirVisual",
  description: "城市空气质量读数与污染监测",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "IQAIR_AIRVISUAL_API_KEY",
      description:
        "随 key 查询参数发送的 IQAir AirVisual API 密钥。从 IQAir API 仪表板创建或复制密钥：https://www.iqair.com/dashboard/api。",
    },
  },
};
