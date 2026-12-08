import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Cloro",
  description: "面向研究与监测的搜索及 AI 回答数据",
  auth: {
    api_key: {
      label: "API 密钥",
      description: "在 https://dashboard.cloro.dev/api-keys 创建工作区 API 密钥。连接时查询剩余额度，不执行收费搜索。",
    },
  },
};
