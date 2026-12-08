import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Pulsetic",
  description: "网站运行状态监控与可用性事件追踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PULSETIC_API_KEY",
      description:
        "Pulsetic API 密钥，通过 Authorization 请求头发送。在 https://app.pulsetic.com/account/api 创建或管理密钥。",
    },
  },
};
