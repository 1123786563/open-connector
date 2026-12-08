import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Booqable",
  description: "租赁业务订单、客户与商品库存管理",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "BOOQABLE_ACCESS_TOKEN",
      description:
        "Booqable 访问令牌，随 Authorization: Bearer 请求头发送。请按照 https://developers.booqable.com/api/authentication.md 中的文档，在 Booqable 账户设置中创建访问令牌。",
    },
  },
};
