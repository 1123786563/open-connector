import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Slab",
  description: "支持文章与主题搜索的团队知识库",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "SLAB_API_TOKEN",
      description:
        "Slab API 令牌作为 Authorization Bearer 令牌发送。从 Slab 的团队设置 > 开发者中复制令牌：https://help.slab.com/en/articles/6545629-developer-tools-api-webhooks。",
    },
  },
};
