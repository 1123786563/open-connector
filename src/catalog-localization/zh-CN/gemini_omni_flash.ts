import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Gemini Omni Flash",
  description: "Google Gemini Omni Flash 1.2 进行 AI 视频生成、编辑、续写",
  auth: {
    api_key: {
      label: "Google Gemini API Key",
      placeholder: "输入你的 Google Gemini API Key",
      description: "在 https://aistudio.google.com/apikey 创建 Google Gemini API Key。视频生成需要付费 API 项目。",
    },
  },
};
