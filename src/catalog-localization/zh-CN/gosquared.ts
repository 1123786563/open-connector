import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "GoSquared",
  description: "实时网站流量与访客行为分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "GOSQUARED_API_KEY",
      description:
        "GoSquared API 密钥，作为 api_key 查询参数传递。在 API 访问设置中创建或管理 API 密钥：https://www.gosquared.com/settings/api",
    },
  },
};
