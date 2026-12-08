import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Google 地图",
  description: "地点发现、地理信息与路线规划",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "GOOGLE_MAPS_API_KEY",
      description:
        "用于 Places、Geocoding 和 Routes API 的 Google Maps Platform API 密钥。请在 Google Cloud Console 中创建并限制该密钥：https://developers.google.com/maps/get-started#create-project-account-key",
    },
  },
};
