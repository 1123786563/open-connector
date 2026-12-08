import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Lemon Squeezy",
  description: "数字商品交易、客户计费与订阅管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "lsq_...",
      description:
        "Lemon Squeezy API 密钥，用于 Authorization Bearer 请求头。在 Settings > API 中创建：https://docs.lemonsqueezy.com/guides/developer-guide/getting-started",
    },
  },
};
