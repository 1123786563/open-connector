import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ImageTranslate.AI",
  description: "图片文字翻译与译文图片生成",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sk_imagetranslate_...",
      description:
        "以 Bearer 令牌形式发送的 ImageTranslate.AI API 密钥。可在官方账户控制台创建或查看 API 密钥：https://imagetranslate.ai/app/api。",
    },
  },
};
