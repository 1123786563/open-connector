import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Faraday",
  description: "客户数据补全与预测性受众分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "FARADAY_API_KEY",
      description:
        "Faraday API 密钥，用于 Authorization Bearer 请求头。登录 Faraday 后创建或管理 API 密钥：https://app.faraday.ai。",
    },
  },
};
