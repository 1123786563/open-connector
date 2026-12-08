import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Klaviyo",
  description: "客户营销自动化与行为事件分析",
  auth: {
    api_key: {
      label: "私有 API 密钥",
      placeholder: "KLAVIYO_PRIVATE_API_KEY",
      description:
        "Klaviyo 私有 API 密钥，通过 Authorization: Klaviyo-API-Key 请求头发送。可在 Klaviyo 设置 > 账号 > API 密钥中创建：https://www.klaviyo.com/settings/account/api-keys",
    },
  },
};
