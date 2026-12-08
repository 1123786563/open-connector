import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "IP2Location.io",
  description: "IP 地理定位与域名注册信息",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "IP2LOCATION_API_KEY",
      description:
        "IP2Location.io API 密钥，通过 key 查询参数传递。注册免费计划即可获取：https://www.ip2location.io/ip2location-documentation",
    },
  },
};
