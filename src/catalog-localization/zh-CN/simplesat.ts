import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Simplesat",
  description: "客户满意度问卷与个人反馈分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SIMPLESAT_API_KEY",
      description:
        "Simplesat API 密钥随 X-Simplesat-Token 标头发送。从 Simplesat API 密钥页面创建和管理 API 密钥：https://app.simplesat.io/settings/api-keys/。",
    },
  },
};
