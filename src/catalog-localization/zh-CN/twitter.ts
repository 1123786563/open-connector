import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "X (Twitter)",
  description: "公开社交动态、对话与账户社区",
  auth: {
    oauth2: {
      fields: {
        appBearerToken: {
          label: "应用 Bearer 令牌",
          description: "仅应用认证端点使用的应用专用 Bearer 令牌。",
        },
      },
    },
  },
};
