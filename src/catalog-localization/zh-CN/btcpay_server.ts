import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "BTCPay Server",
  description: "自托管加密货币支付账单与收款管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "BTCPAY_API_KEY",
      description:
        "BTCPay Server API 密钥，随 Authorization 请求头作为令牌认证发送。在 BTCPay Server 用户设置中创建或管理 API 密钥，或参考官方 Greenfield API 文档：https://docs.btcpayserver.org/API/Greenfield/v1/",
    },
  },
};
