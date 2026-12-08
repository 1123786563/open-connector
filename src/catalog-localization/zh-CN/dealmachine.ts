import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "DealMachine",
  description: "房产查找、产权研究与房地产线索开发",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "dm_sk_live_xxx",
      description:
        "作为 Bearer 令牌发送的 DealMachine API 密钥。请在开发者设置中创建或查看密钥：https://dealmachine.com/settings/developer。",
    },
  },
};
