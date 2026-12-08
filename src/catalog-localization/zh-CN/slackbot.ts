import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Slack 机器人",
  description: "以 Slack 应用机器人身份发送消息并接收事件；搜索用户可见内容请使用 Slack。",
  auth: {
    oauth2: {
      fields: {
        appId: {
          label: "Slack App ID",
          description: "Slack 应用 Basic Information 中的 App ID，普通 OAuth 连接可不填。",
        },
        signingSecret: {
          label: "Slack Signing Secret",
          description: "Slack 应用 Basic Information 中的应用级签名密钥，用于回调验签，普通 OAuth 连接可不填。",
        },
      },
    },
  },
};
