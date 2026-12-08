import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Anymail Finder",
  description: "潜客研究中的企业邮箱查找与验证",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ANYMAIL_FINDER_API_KEY",
      description:
        "Anymail Finder API 密钥，随 Authorization 头发送。请在 https://app.anymailfinder.com/settings/api 创建或复制。",
    },
  },
};
