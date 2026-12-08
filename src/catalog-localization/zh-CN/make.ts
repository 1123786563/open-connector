import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Make",
  description: "连接应用与服务的可视化工作流自动化",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "12345678-12ef-abcd-1234-1234567890ab",
      description:
        "Make API 令牌，用于 Authorization: Token 头。在 Make 个人资料中创建或管理 API 令牌：https://developers.make.com/api-documentation/authentication/create-authentication-token。",
    },
  },
};
