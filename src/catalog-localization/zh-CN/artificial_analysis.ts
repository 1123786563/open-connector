import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Artificial Analysis",
  description: "独立 AI 模型评测、定价与性能数据",
  auth: {
    api_key: {
      label: "API 密钥",
      description:
        "在 https://artificialanalysis.ai/api-key-management-redirect 创建组织 API 密钥。连接时读取免费模型列表第一页，消耗共享额度中的一次请求。",
    },
  },
};
