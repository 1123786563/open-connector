import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Snipcart",
  description: "电商购物车、订单与客户管理",
  auth: {
    api_key: {
      label: "Secret API 密钥",
      placeholder: "YOUR_SECRET_API_KEY",
      description:
        "Snipcart Secret API 密钥，用作 HTTP Basic Auth 用户名。请按照 https://docs.snipcart.com/v3/api-reference/authentication 在商家后台创建测试或正式密钥。",
    },
  },
};
