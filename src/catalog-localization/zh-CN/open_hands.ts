import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "OpenHands",
  description: "AI 软件开发任务与代码仓库协作",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "openhands_api_key",
      description:
        "OpenHands Cloud API 密钥，用于 Authorization Bearer 头。在 OpenHands Cloud 的设置 > API 密钥中创建：https://app.all-hands.dev/settings/api-keys。",
    },
  },
};
