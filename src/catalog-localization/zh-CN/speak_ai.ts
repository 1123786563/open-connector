import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Speak AI",
  description: "音视频转录与说话人及时间戳分析",
  auth: {
    api_key: {
      label: "API 密钥",
      description:
        "用于获取短期访问令牌的 Speak AI API 密钥。可在 https://app.speakai.co/developers/apikeys 生成或管理密钥。",
    },
  },
};
