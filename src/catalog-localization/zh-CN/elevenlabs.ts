import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ElevenLabs",
  description: "AI 语音合成与音效生成服务",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "xi-api-key",
      description:
        "ElevenLabs API 密钥，随 xi-api-key 请求头发送。在“开发者 > API 密钥”中创建或管理密钥，详见：https://help.elevenlabs.io/hc/en-us/articles/14599447207697-How-to-authorize-yourself-using-your-xi-api-key",
    },
  },
};
