import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Hamsa",
  description: "语音 AI 助手与语音生成服务",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_HAMSA_API_KEY",
      description:
        "在 Authorization 头中发送的 Hamsa API 密钥。从 Hamsa 仪表板的 API 密钥页面创建并复制密钥：https://agents.tryhamsa.com/settings/api-keys",
    },
  },
};
