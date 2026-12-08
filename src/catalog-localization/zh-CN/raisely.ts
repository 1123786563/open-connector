import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Raisely",
  description: "在线筹款活动与筹款页面管理",
  auth: {
    api_key: {
      label: "活动密钥",
      placeholder: "raisely-sk-...",
      description:
        "Raisely 活动密钥，用作 Bearer 令牌。在 Raisely 管理后台创建或查看，官方开发者门户见 https://raisely.com/developers。",
    },
  },
};
