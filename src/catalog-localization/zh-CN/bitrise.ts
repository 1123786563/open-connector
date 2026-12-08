import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Bitrise",
  description: "移动应用自动构建、测试与发布交付",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "bitrise_api_token",
      description:
        "Bitrise API 令牌，用于 Authorization 请求头。请在 Bitrise API 设置中创建或查看个人访问令牌和工作区 API 令牌：https://app.bitrise.io/me/profile#/security。",
    },
  },
};
