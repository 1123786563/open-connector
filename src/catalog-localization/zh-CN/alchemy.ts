import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Alchemy",
  description: "区块链应用基础设施与链上数据访问",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ALCHEMY_API_KEY",
      description:
        "Alchemy API 密钥，用于 Authorization: Bearer 头。请从 Alchemy 控制台的应用详情页复制，参见官方指南：https://www.alchemy.com/docs/create-an-api-key",
    },
  },
};
