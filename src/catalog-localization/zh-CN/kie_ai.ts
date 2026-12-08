import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "KIE.AI",
  description: "AI 图像、视频、音乐与语言模型服务",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "KIE_AI_API_KEY",
      description:
        "KIE.AI API 密钥，作为 Bearer 令牌发送。可在 KIE.AI API 密钥页面创建和管理密钥：https://kie.ai/api-key",
    },
  },
};
