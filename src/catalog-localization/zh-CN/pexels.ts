import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Pexels",
  description: "面向创意项目的图库照片与视频发现",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PEXELS_API_KEY",
      description:
        "Pexels API 密钥，用于 api.pexels.com 请求的 Authorization 请求头。从 Pexels API 页面获取：https://www.pexels.com/api/。",
    },
  },
};
