import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Botsonic",
  description: "基于企业知识与客服内容构建 AI 聊天机器人",
  auth: {
    api_key: {
      label: "机器人 API 令牌",
      placeholder: "botsonic_bot_api_token",
      description:
        "随 X-BOT-KEY 请求头发送的 Botsonic 机器人 API 令牌。打开您的 Botsonic 仪表板，选择一个机器人，然后按照 https://docs.botsonic.com/docs/rest-api 中的说明从“集成页面 > REST API”复制令牌。",
    },
  },
};
