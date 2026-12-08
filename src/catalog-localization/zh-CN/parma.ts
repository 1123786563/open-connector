import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Parma",
  description: "通过联系人笔记与分组管理关系",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "PARMA_API_TOKEN",
      description: "Parma 工作区 API 令牌，作为 Bearer 凭据发送。在 https://app.parma.ai/api 复制或创建令牌。",
    },
  },
};
