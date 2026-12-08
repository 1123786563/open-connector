import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "IPGeolocation.io",
  description: "IP 地理定位、时区与当地天文信息",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "IPGEOLOCATION_IO_API_KEY",
      description:
        "IPGeolocation.io API 密钥，作为 apiKey 查询参数传递。您可以在 IPGeolocation.io 控制面板中获取或管理 API 密钥：https://app.ipgeolocation.io/",
    },
  },
};
