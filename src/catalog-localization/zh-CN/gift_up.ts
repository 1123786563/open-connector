import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Gift Up",
  description: "电子礼品卡销售与余额管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "GIFT_UP_API_KEY",
      description:
        "Gift Up API 密钥，作为 Authorization 请求头中的 Bearer 令牌发送。在 Gift Up 仪表板中创建或查看 API 密钥：https://giftup.app/integrations/api-keys。",
    },
  },
};
