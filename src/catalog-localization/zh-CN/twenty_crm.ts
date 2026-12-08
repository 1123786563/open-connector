import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Twenty CRM",
  description: "基于结构化业务记录的可定制客户关系管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "twenty_api_key",
      description:
        "Twenty API 密钥，作为 Bearer 令牌发送。在 Twenty 工作区的“设置 > API 和 Webhooks > 创建密钥”中创建：https://docs.twenty.com/developers/extend/api",
    },
  },
};
