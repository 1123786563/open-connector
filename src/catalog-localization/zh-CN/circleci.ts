import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "CircleCI",
  description: "持续集成流水线、构建流程与交付分析",
  auth: {
    api_key: {
      label: "个人 API 令牌",
      placeholder: "circleci_personal_token",
      description:
        "CircleCI 个人 API 令牌，用于 Circle-Token 标头。API v2 不支持项目令牌。请在 CircleCI 的 User Settings > Personal API Tokens 下创建：https://app.circleci.com/settings/user/tokens。",
    },
  },
};
