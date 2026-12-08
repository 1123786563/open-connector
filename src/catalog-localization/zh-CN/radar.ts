import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Radar",
  description: "地理编码与附近地点搜索服务",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "RADAR_API_KEY",
      description:
        "Radar API 密钥，随 Authorization 请求头发送。可在 Radar 设置页面找到可发布和秘密 API 密钥：https://dashboard.radar.com/settings",
    },
  },
};
