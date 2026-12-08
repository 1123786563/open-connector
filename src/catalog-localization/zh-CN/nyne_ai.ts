import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Nyne.ai",
  description: "人员与企业研究及资料补全",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "NYNE_API_KEY",
      description:
        "Nyne.ai API 密钥，通过 X-API-Key 头发送。从 Nyne.ai API 密钥仪表板生成 API 密钥：https://nyne.ai/api-keys。",
    },
  },
};
