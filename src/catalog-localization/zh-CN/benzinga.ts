import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Benzinga",
  description: "财经新闻、财报日程与分析师评级",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "BENZINGA_API_KEY",
      description:
        "Benzinga API 密钥，作为 token 查询参数传递。在 Benzinga API 仪表板创建账户并管理 API 访问权限：https://www.benzinga.com/apis/",
    },
  },
};
