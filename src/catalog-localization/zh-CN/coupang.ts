import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Coupang",
  description: "电商平台卖家商品、库存、订单与退货管理",
  auth: {
    custom_credential: {
      fields: {
        vendorId: {
          label: "供应商 ID",
          placeholder: "A00012345",
          description:
            "Coupang WING 中与您的 Open API 密钥一起显示的供应商/卖家代码。可在卖家信息下签发或查看：https://developers.coupang.com/en/faq/where-can-i-issue-check-api-keyaccesskey-secretkey",
        },
        accessKey: {
          label: "访问密钥",
          placeholder: "粘贴您的 Coupang 访问密钥",
          description:
            "从 Coupang WING 签发的用于 Open API 请求签名的访问密钥：https://developers.coupang.com/en/faq/where-can-i-issue-check-api-keyaccesskey-secretkey",
        },
        secretKey: {
          label: "Secret Key",
          placeholder: "粘贴您的 Coupang Secret Key",
          description:
            "与 Access Key 配对用于 HMAC-SHA256 签名的 Secret Key。可在 Coupang WING 中查看：https://developers.coupang.com/en/faq/where-can-i-issue-check-api-keyaccesskey-secretkey",
        },
        market: {
          label: "市场",
          placeholder: "KR",
          description: "Coupang 买家市场代码，KR 或 TW。韩国留空；台湾集成必须发送 TW。",
        },
      },
    },
  },
};
