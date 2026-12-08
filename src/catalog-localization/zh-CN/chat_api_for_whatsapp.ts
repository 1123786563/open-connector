import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Chat API for WhatsApp",
  description: "WhatsApp 消息、聊天记录与发送队列管理",
  auth: {
    api_key: {
      label: "令牌",
      placeholder: "CHAT_API_TOKEN",
      description:
        "Chat API 令牌，作为 token 查询参数发送。登录 Chat API，从 API 访问仪表板复制您的实例令牌：https://chat-api.com/en/get-api.html#login。",
    },
  },
};
