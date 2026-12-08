import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Assured Platform",
  description: "医护资质审核与保险支付方入网管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ASSURED_PLATFORM_API_KEY",
      description:
        "Assured Platform 账户 API 密钥，通过 x-api-key 请求头发送。请发送邮件至 support@withassured.com 向 Assured 支持申请密钥；参见 https://developers.withassured.com/。",
    },
  },
};
