import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Voicemaker",
  description: "支持多语言音色的文本转语音生成",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_VOICEMAKER_API_KEY",
      description:
        "Voicemaker API 密钥，作为 Bearer 令牌发送。可在 Voicemaker 仪表板中创建或查看 API 密钥：https://developer.voicemaker.in/user/apikeys",
    },
  },
};
