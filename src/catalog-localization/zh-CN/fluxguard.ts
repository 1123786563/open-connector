import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Fluxguard",
  description: "网站变化监测与页面抓取管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "FLUXGUARD_API_KEY",
      description:
        "Fluxguard API 密钥，通过 x-api-key 请求头发送。请从 Fluxguard 组织设置中创建：https://app.fluxguard.com/settings?tab=org",
    },
  },
};
