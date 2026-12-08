import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "IssueBadge",
  description: "数字凭证颁发与徽章记录管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "1|...",
      description:
        "IssueBadge API 密钥，用于 Bearer 身份验证。登录后打开 Settings → Developer 创建密钥：https://issuebadge.com/features/integrations/rest-api",
    },
  },
};
