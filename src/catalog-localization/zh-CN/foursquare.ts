import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Foursquare",
  description: "地点发现、商户详情、照片与访客提示",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "FSQ_API_KEY",
      description:
        "Foursquare Places API 密钥，用于 Authorization: Bearer <api_key> 请求头。请从项目 API 密钥页面生成或撤销：https://docs.foursquare.com/developer/docs/manage-api-keys",
    },
  },
};
