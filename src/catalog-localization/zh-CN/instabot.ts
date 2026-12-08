import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Instabot",
  description: "客户聊天机器人与会话线索管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "INSTABOT_API_KEY",
      description:
        "Instabot API 密钥，随 X-Instabot-Api-Key 请求头发送。可在 Instabot 门户的应用设置界面中查看：https://app.instabot.io/",
    },
  },
};
