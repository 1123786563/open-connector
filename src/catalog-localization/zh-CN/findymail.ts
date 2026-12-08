import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Findymail",
  description: "职业邮箱查找与企业联系人验证",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "findymail_api_key",
      description:
        "用作 Bearer 令牌的 Findymail API 密钥。从 Findymail API 仪表板创建或复制：https://app.findymail.com/docs/。",
    },
  },
};
