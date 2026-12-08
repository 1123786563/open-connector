import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Census Bureau",
  description: "美国人口普查数据与地区统计查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CENSUS_API_KEY",
      description:
        "Census Data API 密钥，作为 key 查询参数传递。可在 https://api.census.gov/data/key_signup.html 申请或管理密钥。",
    },
  },
};
