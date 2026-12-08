import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TheHive 5",
  description: "安全告警研判与事件调查案件管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "您的 TheHive 5 API 密钥",
      description:
        "作为 Bearer 令牌发送的 API 密钥。组织管理员从“组织”>“创建 API 密钥”创建用户密钥；超级管理员使用“用户”>“创建 API 密钥”。请参阅 https://docs.strangebee.com/thehive/administration/authentication/configure-authentication/。",
    },
  },
};
