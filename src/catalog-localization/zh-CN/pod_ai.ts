import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Pod AI",
  description: "使用 AI 语音助手自动拨打电话",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "POD_AI_API_KEY",
      description:
        "Pod AI API 密钥，随 X-Api-Key 请求头发送。在 Pod 仪表板的“设置”->“API 密钥”中创建或管理密钥：https://www.callpod.ai/docs/api-reference/authentication。",
    },
  },
};
