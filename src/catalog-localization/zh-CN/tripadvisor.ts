import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Tripadvisor",
  description: "旅行目的地搜索、场所详情与照片",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TRIPADVISOR_API_KEY",
      description:
        "Tripadvisor Content API 密钥，作为 key 查询参数传递。登录并在 https://www.tripadvisor.com/business/solutions/hotels/content-api 获取或管理密钥。",
    },
  },
};
