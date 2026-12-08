import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SERPHouse",
  description: "本地化搜索引擎结果与结构化数据交付",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SERPHOUSE_API_KEY",
      description:
        "SERPHouse API 密钥，用作 Bearer 令牌。在 https://app.serphouse.com/login 登录后在 SERPHouse 账户仪表板中找到。",
    },
  },
};
