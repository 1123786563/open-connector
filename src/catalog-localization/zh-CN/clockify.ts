import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Clockify",
  description: "跨项目、任务与团队的工作时间跟踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "clockify_api_key",
      description:
        "Clockify API 密钥，用于 X-Api-Key 请求头。可在偏好设置 > 高级 > API 密钥 中生成：https://clockify.me/help/troubleshooting/api-key-and-authentication/where-to-generate-api-key-for-account。",
    },
  },
};
