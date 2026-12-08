import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "BigCommerce",
  description: "电商在线店铺与商品目录管理",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "BIGCOMMERCE_ACCESS_TOKEN",
      description:
        "用于 X-Auth-Token 请求头的 BigCommerce Store API 账户访问令牌。请在“设置 > 商店级 API 账户”中创建或查看 Store API 账户：https://support.bigcommerce.com/s/article/Store-API-Accounts",
    },
  },
};
