import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Razorpay",
  description: "在线收款、支付订单处理与退款",
  auth: {
    api_key: {
      label: "Key Secret",
      placeholder: "rzp_test_xxxxxxxxxxxx",
      description:
        "Razorpay Key Secret，与 Key ID 一起用于 HTTP Basic 认证。在 Razorpay 仪表板 > 账户与设置 > API 密钥中生成 API 密钥：https://razorpay.com/docs/api/authentication/",
    },
  },
};
