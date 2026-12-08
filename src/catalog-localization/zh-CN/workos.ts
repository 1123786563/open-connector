import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "WorkOS",
  description: "企业身份基础设施与应用用户认证",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "WORKOS_API_KEY",
      description:
        "作为 Bearer 令牌发送的 WorkOS Secret API 密钥。在 WorkOS 仪表板中查看和管理密钥：https://dashboard.workos.com/api-keys。",
    },
  },
};
