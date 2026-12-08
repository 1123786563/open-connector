import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SamCart",
  description: "在线结账、商品销售与订阅管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "SAMCART_API_TOKEN",
      description:
        "SamCart API 令牌随 sc-api 标头发送。API 访问目前由 SamCart 支持团队授予；在 https://help.samcart.com/support/solutions/articles/60000805533-samcart-api 请求令牌。",
    },
  },
};
