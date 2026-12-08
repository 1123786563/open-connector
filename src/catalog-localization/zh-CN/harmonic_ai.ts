import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Harmonic.ai",
  description: "企业与专业人士资料发现及补全",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "HARMONIC_API_KEY",
      description:
        "随 apikey 头发送的 Harmonic 团队 API 密钥。可在 Harmonic 控制台的 API 设置中创建或管理：https://console.harmonic.ai/settings/api-keys。",
    },
  },
};
