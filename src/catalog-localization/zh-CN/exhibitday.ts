import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ExhibitDay",
  description: "活动规划、任务分配与截止日期跟踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_API_KEY",
      description:
        "ExhibitDay 工作区 API 密钥。前往 Workspace Settings > API & Integrations > API Access 获取：https://api.exhibitday.com/。",
    },
  },
};
