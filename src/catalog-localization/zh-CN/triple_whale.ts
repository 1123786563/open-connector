import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Triple Whale",
  description: "电商数据分析与客户旅程营销归因",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TRIPLE_WHALE_API_KEY",
      description:
        "随 x-api-key 头发送的 Triple Whale API 密钥。在 Triple Whale 应用中的数据 > API 中生成：https://app.triplewhale.com/api-keys",
    },
  },
};
