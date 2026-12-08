import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "HeyGen",
  description: "AI 数字人视频与个性化视频生成",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "HEYGEN_API_KEY",
      description:
        "HeyGen API 密钥，随 X-Api-Key 头发送。可在 HeyGen API 设置中创建或查看 API 密钥：https://app.heygen.com/settings?nav=API。",
    },
  },
};
