import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Checkly",
  description: "基于自动检查与历史结果的应用监控",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "checkly_api_key",
      description:
        "Checkly API 密钥，用于 Authorization Bearer 标头。请在 https://app.checklyhq.com/settings/user/api-keys 创建或查看 API 密钥。",
    },
  },
};
