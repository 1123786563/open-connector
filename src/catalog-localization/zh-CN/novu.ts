import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Novu",
  description: "多渠道通知工作流与订阅者管理",
  auth: {
    api_key: {
      label: "密钥",
      placeholder: "NOVU_SECRET_KEY",
      description:
        "Novu 环境密钥，用于 Authorization: ApiKey 头。在 Novu 仪表板的开发者 > API 密钥下找到：https://docs.novu.co/api-reference/authentication。",
    },
  },
};
