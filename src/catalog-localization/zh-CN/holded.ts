import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Holded",
  description: "企业开票、会计、库存与客户关系管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "HOLDED_API_TOKEN",
      description:
        "用作 Bearer 令牌的 Holded API 令牌。可从 Holded 开发者 API 令牌页面创建或复制：https://www.holded.com/developers/authentication",
    },
  },
};
