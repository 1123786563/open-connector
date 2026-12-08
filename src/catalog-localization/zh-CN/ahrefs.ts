import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Ahrefs",
  description: "网站、关键词与搜索表现的 SEO 研究",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "AHREFS_API_KEY",
      description:
        "Ahrefs API 密钥，用作 Bearer 令牌。登录后在账户设置 / API 密钥中创建或管理 API 密钥：https://docs.ahrefs.com/en/api/docs/api-keys-creation-and-management。",
    },
  },
};
