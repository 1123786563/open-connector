import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Sender",
  description: "基于订阅者资料与受众分组的邮件营销",
  auth: {
    api_key: {
      label: "API 访问令牌",
      placeholder: "sender_api_token",
      description:
        "Sender API 访问令牌，用于 Authorization Bearer 请求头。在 Sender 账户设置中创建或管理：https://app.sender.net/settings/tokens。",
    },
  },
};
