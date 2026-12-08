import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Recall.ai",
  description: "通过会议机器人录制通话并获取会议数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "recallai_api_key",
      description:
        "Recall.ai API 密钥，用于 Authorization Token 请求头。从区域 Recall 仪表板的 API 密钥页面创建，例如 https://us-east-1.recall.ai/dashboard/developers/api-keys；区域指南见 https://docs.recall.ai/docs/regions.md，以获取正确的基础 URL。",
    },
  },
};
