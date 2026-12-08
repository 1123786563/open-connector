import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Jamie",
  description: "AI 会议笔记、内容搜索与任务跟踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "jk_...",
      description:
        "随 x-api-key 请求头发送的 Jamie API 密钥。可在 Jamie 设置的“开发者 > API 密钥”中创建：https://docs.meetjamie.ai/developers/api/getting-started。",
    },
  },
};
