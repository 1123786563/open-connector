import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Pingdom",
  description: "网站可用性监控与性能检查",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "pingdom_api_token",
      description:
        "Pingdom API 令牌，与 Authorization Bearer 请求头一起使用。在“我的 Pingdom”下的“集成”->“Pingdom API”中生成：https://my.solarwinds.cloud/。",
    },
  },
};
