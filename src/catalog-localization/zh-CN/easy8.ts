import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Easy8",
  description: "项目规划、任务管理与团队工作分配",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "您的 Easy8 API 密钥",
      description:
        "通过 X-Redmine-API-Key 请求头发送的 API 密钥。请启用 REST API 访问，然后在“我的账户”中生成或查看密钥：https://www.easy8.com/services/api。",
    },
  },
};
