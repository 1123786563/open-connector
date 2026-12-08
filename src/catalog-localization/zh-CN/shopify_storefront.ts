import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Shopify Storefront",
  description: "店铺前台商品查询与购物车管理",
  auth: {
    api_key: {
      label: "Storefront 访问令牌",
      placeholder: "shpat_... 或公共 Storefront 令牌",
      description:
        "通过 X-Shopify-Storefront-Access-Token 请求头发送的 Shopify Storefront 访问令牌。可从 Shopify 自定义应用或公共应用设置中创建或复制 Storefront API 令牌：https://shopify.dev/docs/storefronts/headless/building-with-the-storefront-api/getting-started",
    },
  },
};
