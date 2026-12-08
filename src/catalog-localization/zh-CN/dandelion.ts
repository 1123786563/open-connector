import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Dandelion API",
  description: "文本实体提取、情感分析与语义比较",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "DANDELION_API_TOKEN",
      description:
        "Dandelion API 令牌，作为 token 参数发送。在 https://dandelion.eu/profile/plans-and-pricing/ 创建账户并管理套餐。",
    },
  },
};
