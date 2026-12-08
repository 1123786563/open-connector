import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Gemini",
  description: "支持文本、图像、语音和视频的多模态 AI",
  auth: {
    api_key: {
      label: "API 密钥",
      description: "Gemini API 密钥，通过 x-goog-api-key 请求头发送。可从 https://aistudio.google.com/api-keys 获取。",
    },
  },
};
