import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "AiVOOV",
  description: "可选择声音和朗读效果的文本转语音",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "aivoov_api_key",
      description:
        "AiVOOV API 密钥，随 x-api-key 头发送。可在设置文本转语音 API 时从 AiVOOV 账号获取：https://aivoov.com/text-to-speech-api。",
    },
  },
};
