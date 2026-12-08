import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "万相",
  description: "通过视觉模型生成 AI 图像与视频",
  auth: {
    api_key: {
      label: "百炼 API Key",
      placeholder: "北京地域的百炼 API Key",
      description: "用于访问万相模型的北京地域百炼 API Key。",
    },
  },
};
