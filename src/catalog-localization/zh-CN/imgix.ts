import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Imgix",
  description: "图像处理、媒体分发与图片源管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "IMGIX_API_KEY",
      description:
        "Imgix 管理 API 密钥，以 Bearer token 形式发送。从 Imgix 仪表盘的 API 密钥页面创建或复制密钥：https://dashboard.imgix.com/api-keys。",
    },
  },
};
