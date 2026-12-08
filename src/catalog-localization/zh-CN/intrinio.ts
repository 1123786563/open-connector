import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Intrinio",
  description: "金融基础资料与证券市场数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "INTRINIO_API_KEY",
      description:
        "Intrinio API 密钥，作为 Bearer 令牌发送。在 Intrinio 账户页面查看或创建：https://account.intrinio.com/account/api_keys。",
    },
  },
};
