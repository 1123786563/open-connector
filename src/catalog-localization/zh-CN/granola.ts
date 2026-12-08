import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Granola",
  description: "AI 会议笔记、摘要与转录整理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "granola_api_key",
      description:
        "Granola API 密钥，用作 Bearer 令牌。请在 Granola 设置 > 集成 > Granola API 中创建或查看密钥：https://docs.granola.ai/help-center/sharing/integrations/granola-api。",
    },
  },
};
