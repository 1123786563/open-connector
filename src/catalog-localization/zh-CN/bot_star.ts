import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "BotStar",
  description: "聊天机器人内容管理与对话流程发布",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "BOTSTAR_API_TOKEN",
      description:
        "作为 Bearer 令牌发送的 BotStar API 令牌。请从 BotStar 账户个人资料页面复制：https://app.botstar.com/account/profile。",
    },
  },
};
