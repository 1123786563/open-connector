import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Unsplash",
  description: "通过图片搜索与主题合集发现摄影素材",
  auth: {
    api_key: {
      label: "访问密钥",
      placeholder: "UNSPLASH_ACCESS_KEY",
      description:
        "用于 Authorization Client-ID 头的 Unsplash 访问密钥。按照 https://unsplash.com/documentation 中的文档注册应用以获取。",
    },
  },
};
