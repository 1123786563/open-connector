import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "AssemblyAI",
  description: "语音转写与音频内容分析服务",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ASSEMBLYAI_API_KEY",
      description:
        "在 Authorization 头中发送的 AssemblyAI API 密钥。在 AssemblyAI Dashboard 中创建或管理 API 密钥：https://www.assemblyai.com/dashboard。",
    },
  },
};
