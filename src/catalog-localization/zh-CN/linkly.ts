import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Linkly",
  description: "短链接、重定向规则与链接管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "LINKLY_API_KEY",
      description:
        "Linkly API 密钥，用作 Bearer 令牌。在 Linkly 的“设置 > API 密钥”下生成或管理 API 密钥，或参阅 https://linklyhq.com/url-shortener-api-reference。",
    },
  },
};
