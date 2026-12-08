import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "腾讯地图",
  description: "地点搜索、地理编码、路线规划与地图服务",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TENCENT_MAPS_API_KEY",
      description:
        "腾讯地图 API 密钥，作为 key 查询参数发送。在官方控制台创建或管理密钥：https://lbs.qq.com/dev/console/key/manage。",
    },
  },
};
