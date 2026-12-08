import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Payrexx",
  description: "托管在线结账与支付交易管理",
  auth: {
    api_key: {
      label: "API Secret",
      placeholder: "PAYREXX_API_SECRET",
      description:
        "Payrexx API Secret，随 X-API-KEY 请求头发送。在 Payrexx 商户仪表板的 API 和插件下创建或查看：https://docs.payrexx.com/merchant/english/account/api-and-plugins",
    },
  },
};
