import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Ringg AI",
  description: "用于外呼与对话分析的 AI 语音助手",
  auth: {
    api_key: {
      label: "工作区 API 密钥",
      placeholder: "YOUR_RINGG_AI_API_KEY",
      description:
        "Ringg AI 工作区 API 密钥，随 X-API-KEY 请求头发送。可从 Ringg AI 仪表板的 API 页面复制或重新生成：https://www.ringg.ai/dashboard/api",
    },
  },
};
