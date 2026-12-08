import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Magic Hour",
  description: "AI 图像、视频与音频创作流程",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "Magic Hour API 密钥",
      description:
        "在 Magic Hour 开发者中心创建 API 密钥：https://magichour.ai/developer?tab=api-keys。此密钥用于媒体生成与编辑，请求会消耗账户积分。",
    },
  },
};
