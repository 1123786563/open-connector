import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Cloudinary",
  description: "云端媒体素材存储、转换与分发",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "cloudinary_api_key",
      description:
        "用于 Upload API 和 Admin API 请求的 HTTP Basic 认证的 Cloudinary API 密钥。可在 Cloudinary 控制台设置 > API 密钥中找到：https://console.cloudinary.com/app/settings/api-keys。",
    },
  },
};
