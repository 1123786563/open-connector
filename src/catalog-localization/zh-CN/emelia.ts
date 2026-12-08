import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Emelia",
  description: "邮件外联活动与联系人互动跟踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "EMELIA_API_KEY",
      description:
        "在 Authorization 请求头中发送的 Emelia API 密钥。在 Emelia API 设置中创建或查看：https://app.emelia.io/settings/api",
    },
  },
};
