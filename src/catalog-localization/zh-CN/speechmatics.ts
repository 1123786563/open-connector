import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Speechmatics",
  description: "语音转录与多语言文本及字幕输出",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SPEECHMATICS_API_KEY",
      description:
        "项目范围的 Speechmatics API 密钥用于语音转文本请求。在活动项目中创建：https://portal.speechmatics.com/settings/api-keys。",
    },
  },
};
