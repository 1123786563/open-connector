import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "FraudLabs Pro",
  description: "订单欺诈筛查与商户风险反馈",
  auth: {
    api_key: {
      label: "API 许可证密钥",
      placeholder: "FRAUDLABSPRO_API_KEY",
      description:
        "作为 key 参数传递的 FraudLabs Pro API 许可证密钥。可从您的 FraudLabs Pro 商户区域获取：https://www.fraudlabspro.com/merchant/sign-in。",
    },
  },
};
