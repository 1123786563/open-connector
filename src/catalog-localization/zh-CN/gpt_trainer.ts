import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "GPT-trainer",
  description: "发起机器人对话，读取会话、消息和聊天记录",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "GPT_TRAINER_API_KEY",
      description:
        "在 https://app.gpt-trainer.com 中进入 Account > API Keys > Generate new key。步骤见 https://guide.gpt-trainer.com/api-reference/api-key-setup。连接时会列出机器人以验证访问权限。",
    },
  },
};
