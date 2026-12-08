import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Social Fetch",
  description: "公开社交资料与频道数据获取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sfk_...",
      description:
        "Social Fetch API 密钥在 x-api-key 标头中发送。在 https://app.socialfetch.dev/playground 注册并获取密钥。",
    },
  },
};
