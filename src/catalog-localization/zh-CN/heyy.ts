import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Heyy",
  description: "客户联系人整理与沟通渠道管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "heyy_api_key",
      description:
        "以 Bearer 令牌形式发送的 Heyy API 密钥。可在 Heyy 应用的“设置 > API 密钥”中创建：https://docs.heyy.io/api-reference/authentication。",
    },
  },
};
