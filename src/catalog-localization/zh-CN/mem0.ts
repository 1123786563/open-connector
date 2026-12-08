import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mem0",
  description: "面向 AI 应用与智能体的持久记忆存储",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "m0-...",
      description:
        "Mem0 API 密钥，用于 Authorization: Token <api_key>。从 Mem0 仪表板获取：https://docs.mem0.ai/platform/quickstart",
    },
  },
};
