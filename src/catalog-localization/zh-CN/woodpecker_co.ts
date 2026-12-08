import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Woodpecker.co",
  description: "销售邮件触达、营销活动与潜客追踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "WOODPECKER_API_KEY",
      description:
        "Woodpecker.co API 密钥，通过 x-api-key 请求头发送。可在“附加功能 > API 与集成 > API 密钥”中创建，或打开官方 API 密钥页面：https://app.woodpecker.co/panel#add-ons/integrations/api-keys",
    },
  },
};
