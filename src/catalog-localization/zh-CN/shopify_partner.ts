import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Shopify Partner",
  description: "Shopify 开发者合作应用管理与收益查询",
  auth: {
    api_key: {
      label: "Partner API 访问令牌",
      placeholder: "partner_api_access_token",
      description:
        "通过 X-Shopify-Access-Token 请求头发送的 Shopify Partner API 客户端访问令牌。可在 Partners Dashboard 设置中创建：https://shopify.dev/docs/api/partner/latest#create-a-partner-api-client",
    },
  },
};
