import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ArcGIS Online",
  description: "云端地图、地理数据管理与空间分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ARCGIS_ONLINE_API_KEY",
      description:
        "ArcGIS API 密钥，用作 ArcGIS Location Services 的访问令牌。在 ArcGIS 门户中创建 API 密钥凭据：https://developers.arcgis.com/documentation/security-and-authentication/api-key-authentication/tutorials/create-an-api-key/location-platform/。",
    },
  },
};
