import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "AnySearch",
  description: "覆盖通用及专业来源的搜索与网页内容获取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "输入您的 AnySearch API 密钥",
      description:
        "AnySearch API 密钥，作为 Bearer 令牌发送。请在 AnySearch 控制台创建和管理密钥：https://www.anysearch.com/console/api-keys。",
    },
  },
};
