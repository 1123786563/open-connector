import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Keap",
  description: "读取 CRM 联系人并接收变更事件。",
  auth: {
    api_key: {
      label: "API 密钥",
      description:
        "在 Keap Settings > API Settings 创建 Personal Access Token；Classic 位于 Profile > API Settings：https://developer.infusionsoft.com/pat-and-sak/。",
    },
  },
};
