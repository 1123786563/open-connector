import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "LINE",
  description: "通过聊天开展企业消息与客户沟通",
  auth: {
    api_key: {
      label: "Channel Access Token",
      placeholder: "LINE_CHANNEL_ACCESS_TOKEN",
      description:
        "LINE Messaging API 频道访问令牌，作为 Bearer 凭据发送。在 LINE Developers Console 的 Messaging API 选项卡中创建或查看：https://developers.line.biz/console/。",
    },
  },
};
