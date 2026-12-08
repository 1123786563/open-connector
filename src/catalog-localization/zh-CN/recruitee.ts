import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Recruitee",
  description: "招聘团队协作与候选人流程追踪",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "recruitee_api_token",
      description:
        "Recruitee 个人 API 令牌，用于 Authorization Bearer 请求头。在设置 > 应用和插件 > 个人 API 令牌中创建：https://app.recruitee.com/#/settings/api_tokens。",
    },
  },
};
