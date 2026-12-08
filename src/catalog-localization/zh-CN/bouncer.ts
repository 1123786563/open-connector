import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Bouncer",
  description: "邮箱地址验证与邮件名单质量检查",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "BOUNCER_API_KEY",
      description: "Bouncer API 密钥，随 x-api-key 请求头发送。",
    },
  },
};
