import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Viggle",
  description: "AI 角色动画与可复用视觉角色创建",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "VIGGLE_API_KEY",
      description:
        "作为 Bearer 令牌发送的 Viggle API 密钥。在 Viggle 仪表板的 API 密钥页面创建或管理密钥：https://portal.viggle.ai/api-keys。",
    },
  },
};
