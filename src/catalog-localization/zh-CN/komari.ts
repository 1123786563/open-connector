import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Komari",
  description: "服务器资源监控与网络连通性检查",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "输入您的 Komari API 密钥",
      description: "Komari API 密钥作为 Bearer 令牌发送。它目前授予管理员级 API 访问权限，请使用专用密钥。",
    },
  },
};
