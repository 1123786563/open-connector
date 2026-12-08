import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mailcoach",
  description: "邮件活动、邮件列表与订阅者管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "您的 Mailcoach API 令牌",
      description:
        "Mailcoach API 令牌，作为 Bearer 凭据发送。在 https://dashboard.mailcoach.app/settings/account/tokens 创建或管理令牌。",
    },
  },
};
