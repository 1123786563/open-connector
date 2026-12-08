import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Cursor",
  description: "云端编程智能体与团队开发用量管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "crsr_...",
      description:
        "Cursor API 密钥，用于基本认证。可在 Cursor 控制台 > API 密钥 中创建或复制：https://cursor.com/dashboard/api",
    },
  },
};
