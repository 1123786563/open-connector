import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "PixelLab",
  description: "面向游戏与视觉项目的 AI 像素画素材",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "PIXELLAB_API_TOKEN",
      description:
        "PixelLab API 令牌，作为 Bearer 令牌发送。在账户设置中创建或管理令牌：https://www.pixellab.ai/account。",
    },
  },
};
