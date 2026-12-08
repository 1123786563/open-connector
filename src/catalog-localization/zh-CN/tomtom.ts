import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TomTom",
  description: "地点搜索、地理编码与附近场所查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TOMTOM_API_KEY",
      description:
        "TomTom API 密钥，作为 key 查询参数发送。在 https://developer.tomtom.com/how-to-get-tomtom-api-key 创建和管理密钥。",
    },
  },
};
