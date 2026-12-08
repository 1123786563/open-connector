import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TinyFish",
  description: "通过浏览器代理开展网页自动化、研究与监测",
  auth: {
    api_key: {
      label: "API 密钥",
      description:
        "在 https://agent.tinyfish.ai/api-keys 创建 TinyFish API 密钥。Search 和 Fetch 提供每日免费额度；Agent 和 Browser 使用钱包余额或旧版套餐积分。",
    },
  },
};
