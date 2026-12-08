import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Hevy",
  description: "管理训练、计划和身体测量记录",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "HEVY_API_KEY",
      description: "在 https://hevy.com/settings?developer 生成 Hevy Pro API 密钥。API 访问需要 Hevy Pro 订阅。",
    },
  },
};
