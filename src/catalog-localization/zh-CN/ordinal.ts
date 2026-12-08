import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Ordinal",
  description: "社交内容规划、排期与互动管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ord_...",
      description:
        "用于 Authorization Bearer 头的 Ordinal 工作区 API 密钥。可在工作区设置的“API 密钥”页面创建：https://app.tryordinal.com/settings/integrations/api",
    },
  },
};
