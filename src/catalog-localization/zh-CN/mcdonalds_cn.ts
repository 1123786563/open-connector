import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "麦当劳中国",
  description: "通过麦当劳中国 API 查询城市、门店、菜单和商品；下单、优惠券和积分请使用麦当劳中国 MCP。",
  auth: {
    custom_credential: {
      fields: {
        appId: {
          label: "应用 ID",
          placeholder: "麦当劳中国 AppId",
          description: "麦当劳中国商户应用 ID，来自开放平台：https://open.mcd.cn。",
        },
        merchantId: {
          label: "商户 ID",
          placeholder: "麦当劳中国 MerchantId",
          description: "麦当劳中国商户 ID，来自开放平台：https://open.mcd.cn。",
        },
        signingKey: {
          label: "签名密钥",
          placeholder: "麦当劳中国签名密钥",
          description: "与 AppId 和 MerchantId 配对的签名密钥，来自开放平台：https://open.mcd.cn。用于生成 Sign 头。",
        },
        environment: {
          label: "环境",
          placeholder: "prod 或 uat",
          description:
            "麦当劳中国 API 环境。使用 prod 访问 https://api.open.mcd.cn，或使用 uat 访问 https://api-uat.open.mcdchina.net。默认为 prod。",
        },
      },
    },
  },
};
