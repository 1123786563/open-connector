import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Wiza",
  description: "销售潜在客户查找与职业联系人补全",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "wiza_api_key",
      description:
        "作为 Bearer 令牌发送的 Wiza API 密钥。在 Wiza API 文档或账户访问设置中生成：https://docs.wiza.co/account-access/generate-api-key。",
    },
  },
};
