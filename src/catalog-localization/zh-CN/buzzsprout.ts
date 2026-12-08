import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Buzzsprout",
  description: "播客托管、单集发布与下载数据分析",
  auth: {
    api_key: {
      label: "API Token",
      placeholder: "BUZZSPROUT_API_TOKEN",
      description:
        "通过 Authorization 请求头发送的 Buzzsprout API token。前往 Profile > API 获取或重置：https://www.buzzsprout.com/admin/profile/api。",
    },
  },
};
