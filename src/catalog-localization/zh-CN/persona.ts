import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Persona",
  description: "身份验证请求与审核流程",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "persona_api_key",
      description:
        "Persona API 密钥，用于 Authorization Bearer 头。在 Persona 仪表板中创建或查看 API 密钥：https://app.withpersona.com/dashboard/api-keys。",
    },
  },
};
