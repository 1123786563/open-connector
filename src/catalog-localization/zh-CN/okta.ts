import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Okta",
  description: "员工身份、访问控制与用户管理",
  auth: {
    custom_credential: {
      fields: {
        orgUrl: {
          label: "组织 URL",
          placeholder: "https://example.okta.com",
          description: "您的 Okta 组织的 HTTPS 基础 URL，例如 https://example.okta.com 或您配置的 Okta 自定义域名。",
        },
        apiToken: {
          label: "API 令牌",
          placeholder: "OKTA_API_TOKEN",
          description:
            "随 Authorization: SSWS 头发送的 Okta API 令牌。可在管理控制台的“安全 > API > 令牌”中创建：https://developer.okta.com/docs/guides/create-an-api-token/main/。",
        },
      },
    },
  },
};
