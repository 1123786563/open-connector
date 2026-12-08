import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Ably Control",
  description: "实时消息服务的应用、密钥与队列管理",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "ABLY_CONTROL_ACCESS_TOKEN",
      description:
        "Ably Control API 访问令牌，用作 Bearer 令牌。可在 Ably 账户控制台中创建或查看 Control API 访问令牌：https://ably.com/users/access_tokens",
    },
  },
};
