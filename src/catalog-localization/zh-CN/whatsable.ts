import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "WhatsAble",
  description: "支持媒体附件的 WhatsApp 文本通知",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "WHATSABLE_API_KEY",
      description:
        "随 Authorization 头发送的 WhatsAble API 密钥。从 WhatsAble 仪表板的 API 密钥中复制：https://dashboard.whatsable.app。",
    },
  },
};
