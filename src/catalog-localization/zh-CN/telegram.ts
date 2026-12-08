import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Telegram Bot",
  description: "聊天、群组、频道与机器人消息通信",
  auth: {
    api_key: {
      label: "机器人令牌",
      placeholder: "123456789:AA...",
      description:
        "使用 @BotFather 通过 /newbot 创建新机器人，然后将生成的令牌粘贴到这里。Telegram 在 https://core.telegram.org/bots/features#botfather 提供了 BotFather 文档。",
    },
  },
};
