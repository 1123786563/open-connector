import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Product Fruits",
  description: "产品用户引导与客户知识库管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PRODUCT_FRUITS_API_KEY",
      description:
        "Product Fruits API 密钥，以 Bearer 令牌发送。请在“集成 > API 密钥”中创建：https://help.productfruits.com/en/article/rest-api-authentication。",
    },
  },
};
