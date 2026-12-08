import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Geoapify",
  description: "地理编码、地址建议与路线规划",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "GEOAPIFY_API_KEY",
      description:
        "Geoapify API 密钥，作为 apiKey 查询参数发送。请在 Geoapify MyProjects 页面创建：https://myprojects.geoapify.com/。",
    },
  },
};
