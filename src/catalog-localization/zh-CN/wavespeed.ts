import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "WaveSpeedAI",
  description: "图片、视频、音频与 3D 生成模型",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "wsk_...",
      description: "在 https://wavespeed.ai/accesskey 创建 API 密钥，请求使用 Bearer 鉴权。",
    },
  },
};
