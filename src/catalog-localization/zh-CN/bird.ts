import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Bird",
  description: "客户消息渠道、联系人与互动管理",
  auth: {
    api_key: {
      label: "访问密钥",
      placeholder: "BIRD_ACCESS_KEY",
      description:
        "Bird 访问密钥，用于 API 请求的 Authorization 请求头。请在 Bird 安全设置中创建和管理访问密钥：https://app.bird.com/settings/security/access-keys",
    },
  },
};
