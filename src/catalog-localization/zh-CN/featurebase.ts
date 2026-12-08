import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Featurebase",
  description: "客户反馈看板与功能需求管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sk_...",
      description:
        "Featurebase API 密钥，作为 Bearer 令牌发送。从你的 Featurebase 工作区设置中创建或查看 API 密钥：https://docs.featurebase.app/rest-api",
    },
  },
};
