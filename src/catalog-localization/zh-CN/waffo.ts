import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Waffo Pancake",
  description: "商户交易、结账、付款、订单与退款管理",
  auth: {
    custom_credential: {
      fields: {
        merchantId: {
          label: "商户 ID",
          placeholder: "MER_...",
          description:
            "在“仪表板 → API 与开发 → API 密钥”下显示的 Waffo 商户 ID。参见 https://docs.waffo.ai/api-reference/authentication。",
        },
        privateKey: {
          label: "API 私钥",
          placeholder: "-----BEGIN PRIVATE KEY-----",
          description:
            "创建 Waffo API 密钥时下载的 RSA 私钥。粘贴 PEM 文本或使用转义的 \\n 换行符。Waffo 仅显示一次密钥：https://docs.waffo.ai/api-reference/authentication。",
        },
      },
    },
  },
};
