import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Torii 图片翻译器",
  description: "图片文字提取、翻译与视觉重新排版",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TORII_API_KEY",
      description:
        "Torii Image Translator API 密钥，作为 Bearer 令牌发送。登录并在官方 API 页面生成或管理密钥：https://toriitranslate.com/api。",
    },
  },
};
