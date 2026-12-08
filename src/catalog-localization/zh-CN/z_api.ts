import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Z-API",
  description: "WhatsApp 消息发送、媒体与位置分享",
  auth: {
    api_key: {
      label: "客户端令牌",
      placeholder: "Z_API_CLIENT_TOKEN",
      description:
        "随 Client-Token 头发送的 Z-API 账户安全令牌。从 Z-API 面板的“安全”选项卡创建：https://developer.z-api.io/en/security/client-token。",
    },
  },
};
