import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Lightfield",
  description: "客户关系档案与可定制销售数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sk_lf_...",
      description:
        "Lightfield API 密钥，作为 Bearer 令牌发送。管理员可以从 Lightfield API 密钥设置页面创建和撤销密钥：https://crm.lightfield.app/crm/settings/api-keys。",
    },
  },
};
