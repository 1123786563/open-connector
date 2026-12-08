import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Amplemarket",
  description: "销售潜客开发与外联互动管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "amplemarket_api_key",
      description:
        "用作 Bearer 令牌的 Amplemarket API 密钥。可在 Amplemarket Dashboard 的设置 > API 下创建或查看：https://docs.amplemarket.com/guides/quickstart。",
    },
  },
};
