import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Vapi",
  description: "语音 AI 助手开发与通话运营",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "vapi_api_key",
      description:
        "Vapi API 密钥，用于 Authorization Bearer 请求头。从 Vapi 控制台的 API 密钥中获取，如 https://docs.vapi.ai/observability/monitoring-quickstart 所示。",
    },
  },
};
