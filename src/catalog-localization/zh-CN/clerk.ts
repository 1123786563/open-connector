import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Clerk",
  description: "应用用户身份认证与账户管理",
  auth: {
    api_key: {
      label: "密钥",
      placeholder: "sk_test_...",
      description:
        "Clerk 密钥，用于 Authorization Bearer 请求头。可在 Clerk 控制台的 API 密钥页面创建或查看：https://dashboard.clerk.com/last-active?path=api-keys",
    },
  },
};
