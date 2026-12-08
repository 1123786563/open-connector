import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Smartlead",
  description: "陌生客户邮件触达与发件账户管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SMARTLEAD_API_KEY",
      description:
        "Smartlead API 密钥，作为 api_key 查询参数发送。可在 https://app.smartlead.ai 的 Smartlead 设置 > API 密钥中生成。",
    },
  },
};
