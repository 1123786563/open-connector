import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Front",
  description: "共享客户沟通收件箱与团队联系人管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "Bearer token",
      description:
        "作为 Bearer 令牌发送的 Front Core API 令牌。请在“设置 > 开发者 > API 令牌”中创建或查看令牌，或参阅 https://dev.frontapp.com/docs/create-and-revoke-api-tokens。",
    },
  },
};
