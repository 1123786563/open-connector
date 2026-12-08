import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Auth0 Management",
  description: "应用身份认证、授权与访问管理",
  auth: {
    api_key: {
      label: "Management API 访问令牌",
      placeholder: "AUTH0_MANAGEMENT_API_TOKEN",
      description:
        "Auth0 Management API 访问令牌，作为 Bearer 令牌发送。请创建 Machine-to-Machine 应用并授权其访问 Auth0 Management API：https://auth0.com/docs/api/management/v2。",
    },
  },
};
