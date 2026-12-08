import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Crowdin",
  description: "翻译项目管理与源内容本地化",
  auth: {
    api_key: {
      label: "个人访问令牌",
      description:
        "用于 Authorization Bearer 头的 Crowdin 个人访问令牌。请在 https://crowdin.com/settings#api-key 创建或管理。",
    },
  },
};
