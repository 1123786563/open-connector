import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Taskade",
  description: "管理工作区项目、任务并调用 AI 代理",
  auth: {
    api_key: {
      label: "个人访问 token",
      placeholder: "TASKADE_PERSONAL_ACCESS_TOKEN",
      description: "在 https://www.taskade.com/settings/api 的 Settings > API 创建个人访问 token。",
    },
  },
};
