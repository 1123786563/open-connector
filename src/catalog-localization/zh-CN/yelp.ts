import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Yelp",
  description: "本地商家搜索与商家详情查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YELP_API_KEY",
      description:
        "用于 Authorization: Bearer <api_key> 头的 Yelp 私有 API 密钥。在 https://docs.developer.yelp.com/docs/fusion-authentication 创建应用以获取 API 密钥。",
    },
  },
};
