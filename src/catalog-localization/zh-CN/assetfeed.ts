import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "AssetFeed",
  description: "估算英文文本中疑似 AI 生成内容的占比",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_ASSETFEED_API_KEY",
      description: "在 https://assetfeed.com/api-keys 创建 API 密钥。",
    },
  },
};
