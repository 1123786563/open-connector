import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "HotspotSystem",
  description: "Wi-Fi 热点管理与客户接入控制",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "HOTSPOTSYSTEM_API_KEY",
      description:
        "HotspotSystem API 密钥，随 sn-apikey 请求头发送。可在控制中心 > 工具与设置 > API 密钥中生成：https://www.hotspotsystem.com/controlcenter/api.php",
    },
  },
};
