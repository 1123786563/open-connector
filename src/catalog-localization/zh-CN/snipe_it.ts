import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Snipe-IT",
  description: "IT 硬件资产追踪与用户分配管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "snipe_it_api_key",
      description:
        "Snipe-IT API 密钥作为 Authorization Bearer 令牌发送。从 Snipe-IT 用户菜单中的管理 API 密钥下创建或查看 API 密钥：https://snipe-it.readme.io/docs/connecting-to-google-docs。",
    },
  },
};
