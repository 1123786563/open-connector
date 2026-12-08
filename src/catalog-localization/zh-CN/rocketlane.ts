import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Rocketlane",
  description: "客户实施项目与服务交付任务管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ROCKETLANE_API_KEY",
      description:
        "通过 api-key 请求头发送的 Rocketlane API 密钥。请在 Rocketlane 的“个人资料 > 设置 > API”中按照官方身份验证指南生成：https://developer.rocketlane.com/docs/authentication",
    },
  },
};
