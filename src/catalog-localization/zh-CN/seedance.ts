import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Seedance",
  description: "根据文本与视觉输入生成 AI 视频",
  auth: {
    api_key: {
      label: "API Key",
      placeholder: "Seedance API Key",
      description: "用于访问 Seedance API v3 的 API Key。",
    },
  },
};
