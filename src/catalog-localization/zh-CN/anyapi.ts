import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "AnyAPI",
  description: "通过自己的 AnyAPI 账户查询公开电商、社交、旅游和商业数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "aa_live_...",
      description:
        "在 https://getanyapi.com/dashboard/keys 中创建密钥，需允许钱包读取和业务调用。调用费用从您自己的 AnyAPI 钱包扣除。",
    },
  },
};
