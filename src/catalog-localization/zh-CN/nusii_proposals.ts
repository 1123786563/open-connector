import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Nusii Proposals",
  description: "商务提案制作、模板与客户发送",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "NUSII_API_KEY",
      description:
        "Nusii API 令牌，通过 Authorization 头发送。在 Nusii 设置 > API 中创建或查看令牌：https://app.nusii.com/settings/api。",
    },
  },
};
