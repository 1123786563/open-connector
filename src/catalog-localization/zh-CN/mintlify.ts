import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mintlify",
  description: "开发者文档托管、预览与部署",
  auth: {
    api_key: {
      label: "管理员 API 密钥",
      placeholder: "mint_...",
      description:
        "Mintlify 管理员 API 密钥，用作 Bearer 令牌。在组织 API 密钥页面创建：https://app.mintlify.com/settings/organization/api-keys。",
    },
  },
};
