import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "可灵 AI",
  description: "由文本与参考素材引导的 AI 视频生成",
  auth: {
    api_key: {
      label: "API Key",
      placeholder: "可灵 AI API Key",
      description: "用于访问可灵 AI 官方 V3 API 的 API Key。可在 https://klingai.com/dev/api-key 创建。",
    },
  },
};
