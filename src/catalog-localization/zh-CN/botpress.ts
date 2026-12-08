import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Botpress",
  description: "支持对话工作流与集成的 AI 机器人构建",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "BOTPRESS_API_TOKEN",
      description:
        "作为 Bearer 令牌发送的 Botpress API 令牌。请从 Botpress 仪表板的 API 设置中生成令牌，并将其与您的工作区 ID 一起使用：https://botpress.com/docs/api-reference/admin-api/getting-started。",
    },
  },
};
