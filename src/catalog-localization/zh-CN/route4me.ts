import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Route4Me",
  description: "多个目的地的路线规划与优化",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ROUTE4ME_API_KEY",
      description:
        "Route4Me API 密钥，作为 api_key 查询参数传递。按照官方指南从 Route4Me 账号设置中复制：https://support.route4me.com/retrieving-your-route4me-api-key/",
    },
  },
};
