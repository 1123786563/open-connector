import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "FullEnrich",
  description: "职业联系人与企业资料补全",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "FULLENRICH_API_KEY",
      description:
        "用于 Authorization Bearer 头的 FullEnrich API 密钥。请在 FullEnrich API 页面创建或复制：https://app.fullenrich.com/app/api。",
    },
  },
};
