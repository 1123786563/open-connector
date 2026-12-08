import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Deepgram",
  description: "面向音频转写与语音应用的语音 AI 模型",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DEEPGRAM_API_KEY",
      description:
        "Deepgram API 密钥，作为 Authorization: Token <API_KEY> 发送。可在 Deepgram Console 和 API 密钥指南中创建或管理密钥：https://developers.deepgram.com/docs/create-additional-api-keys。",
    },
  },
};
