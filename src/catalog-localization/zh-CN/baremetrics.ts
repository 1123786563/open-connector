import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Baremetrics",
  description: "订阅业务分析与经常性收入记录",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "BAREMETRICS_API_KEY",
      description:
        "Baremetrics API 密钥，用作 Bearer 令牌。在 Baremetrics API 设置中创建或查看：https://app.baremetrics.com/settings/api。",
    },
  },
};
