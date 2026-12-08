import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ElevenReader",
  description: "支持选择 AI 音色的文本语音朗读",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "xi-api-key",
      description:
        "ElevenLabs API 密钥，用于 ElevenReader 操作，随 xi-api-key 请求头发送。在“开发者 > API 密钥”中创建或管理密钥，详见：https://help.elevenlabs.io/hc/en-us/articles/14599447207697-How-to-authorize-yourself-using-your-xi-api-key",
    },
  },
};
