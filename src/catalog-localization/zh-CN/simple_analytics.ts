import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Simple Analytics",
  description: "网站流量分析与服务端事件追踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sa_api_key_...",
      description:
        "Simple Analytics API 密钥与 Api-Key 标头一起使用。在账户设置中创建：https://docs.simpleanalytics.com/api/authenticate。",
    },
  },
};
