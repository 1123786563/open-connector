import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TinyPNG",
  description: "图片压缩、尺寸调整与格式转换",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "tinypng_api_key",
      description:
        "TinyPNG API 密钥，用于 HTTP Basic 认证。从 TinyPNG API 控制台创建，详见 https://tinypng.com/developers/reference。",
    },
  },
};
