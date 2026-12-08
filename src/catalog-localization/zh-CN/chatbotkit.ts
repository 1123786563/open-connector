import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ChatBotKit",
  description: "聊天机器人开发、对话与知识集管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "chatbotkit_api_key",
      description:
        "ChatBotKit API 密钥，用于 Authorization Bearer 标头。请从您的 ChatBotKit 账户令牌页面生成：https://chatbotkit.com/tokens。",
    },
  },
};
