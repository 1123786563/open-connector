import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mapbox",
  description: "数字地图、地理编码与路线导航服务",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "pk.ey...",
      description:
        "Mapbox 访问令牌，用于 access_token 查询参数。从 Mapbox 访问令牌页面创建或复制：https://console.mapbox.com/account/access-tokens/。",
    },
  },
};
