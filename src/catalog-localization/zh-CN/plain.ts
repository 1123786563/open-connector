import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Plain",
  description: "客户支持流程与统一客户档案",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "plainApiKey_xxx",
      description:
        "Plain 机器用户 API 密钥，作为 Bearer 令牌发送。在“设置”->“机器用户”->“添加 API 密钥”中创建，或参阅 https://www.plain.com/docs/graphql/authentication。",
    },
  },
};
