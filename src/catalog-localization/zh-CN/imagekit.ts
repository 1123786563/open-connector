import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ImageKit",
  description: "媒体资产管理、图像优化与分发",
  auth: {
    api_key: {
      label: "私有 API 密钥",
      placeholder: "private_...",
      description:
        "用作 HTTP Basic 认证用户名的 ImageKit 私有 API 密钥。可在 ImageKit 控制台的“开发者选项 > API 密钥”下查看或显示：https://imagekit.io/dashboard/developer/api-keys。",
    },
  },
};
