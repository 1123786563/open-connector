import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "v0",
  description: "使用 AI 生成用户界面与网页项目",
  auth: {
    api_key: {
      label: "API 密钥",
      description: "用于 Authorization Bearer 头的 v0 API 密钥。从 https://v0.dev/chat/settings/keys 获取。",
    },
  },
};
