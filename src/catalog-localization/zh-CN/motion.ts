import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Motion",
  description: "AI 辅助任务规划与项目排期",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "motion_api_key",
      description:
        "Motion API 密钥，通过 X-API-Key 头发送。从 Motion Web 应用的 API 设置中创建或查看 API 密钥：https://app.usemotion.com/。",
    },
  },
};
