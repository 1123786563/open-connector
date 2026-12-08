import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "WhatsApp",
  description: "基于商业号码与审核模板的企业消息通信",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "EAAG...",
      description:
        "用于 Authorization Bearer 头的 Meta 访问令牌。从官方 WhatsApp Cloud API 入门指南和 Meta 商务管理平台生成永久令牌：https://developers.facebook.com/docs/whatsapp/cloud-api/get-started 和 https://business.facebook.com/latest/settings。令牌应包含 WhatsApp Business 消息发送和管理权限。",
    },
  },
};
