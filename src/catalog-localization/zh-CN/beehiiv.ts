import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Beehiiv",
  description: "邮件通讯发布、订阅者管理与受众分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "beehiiv_api_key",
      description:
        "用作 Bearer 令牌的 Beehiiv API 密钥。请在 Beehiiv 账户的“设置 > 集成 > API”中创建：https://developers.beehiiv.com/welcome/create-an-api-key。",
    },
  },
};
