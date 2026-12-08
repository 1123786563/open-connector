import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Tremendous",
  description: "奖励与激励发放及兑换追踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PROD_... 或 TEST_...",
      description:
        "Tremendous API 密钥，用作 Bearer 令牌。在生产环境中，API 访问获批后从团队设置 -> 开发者中创建：https://developers.tremendous.com/docs/production-api-access。",
    },
  },
};
