import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Tradebee（小蜜蜂）",
  description: "网站产品目录与多语言博客内容管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_API_KEY",
      description:
        "在 https://open.tradew.com/developer/secret 创建 Tradebee 站点 API 密钥。密钥仅展示一次，请在创建时保存。",
    },
  },
};
