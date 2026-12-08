import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Circle",
  description: "支持讨论空间与成员管理的在线社区",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "CIRCLE_API_TOKEN",
      description:
        "Circle Admin API 令牌，用于 Authorization Bearer 标头。请在 Circle 社区的 Developers > Tokens 下创建 Admin V2 令牌：https://api.circle.so/apis/admin-api/quick-start",
    },
  },
};
