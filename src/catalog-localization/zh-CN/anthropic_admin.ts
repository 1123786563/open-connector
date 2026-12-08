import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Anthropic Admin",
  description: "模型服务的组织用户、工作区与密钥管理",
  auth: {
    api_key: {
      label: "管理员 API 密钥",
      placeholder: "ANTHROPIC_ADMIN_KEY",
      description:
        "Anthropic Admin API 密钥，随 x-api-key 头发送。请在 Anthropic 控制台创建或管理管理员密钥：https://console.anthropic.com/settings/admin-keys。",
    },
  },
};
