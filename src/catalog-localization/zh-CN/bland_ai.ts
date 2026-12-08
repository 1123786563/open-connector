import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Bland AI",
  description: "AI 电话对话与语音通话转写分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "BLAND_API_KEY",
      description:
        "Bland AI API 密钥，通过 authorization 请求头发送。请在 Bland 仪表板的“设置 > API 密钥”中创建或查看 API 密钥：https://app.bland.ai/dashboard/settings/api-keys。",
    },
  },
};
