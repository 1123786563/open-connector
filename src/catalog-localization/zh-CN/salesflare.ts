import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Salesflare",
  description: "客户关系、销售商机与任务管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "salesflare_api_key",
      description:
        "Salesflare API 密钥作为 Bearer 令牌发送。在 Salesflare 的设置 > API 密钥中创建：https://app.salesflare.com/#/settings/apikeys。",
    },
  },
};
