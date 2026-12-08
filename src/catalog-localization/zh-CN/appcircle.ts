import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Appcircle",
  description: "移动应用构建、测试与分发流程管理",
  auth: {
    api_key: {
      label: "API Key Secret",
      placeholder: "APPCIRCLE_API_KEY_SECRET",
      description:
        "Appcircle API Key Secret，用于换取短期访问令牌。创建组织 API 密钥后，从我的组织 > 安全 > API 密钥复制一次性 Secret：https://docs.appcircle.io/account/my-organization/security/api-keys。",
    },
  },
};
