import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Chatwork",
  description: "团队消息、共享聊天室与任务协作",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "chatwork_api_token",
      description: "Chatwork API 令牌，通过 X-ChatWorkToken 请求头发送。从 Chatwork API 设置页面生成。",
    },
  },
};
