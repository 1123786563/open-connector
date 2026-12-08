import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Confluence",
  description: "团队文档、知识空间与协作页面",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "ATLASSIAN_API_TOKEN",
      description:
        "用于 Confluence Cloud 基本认证密码的 Atlassian API 令牌。在 https://id.atlassian.com/manage-profile/security/api-tokens 创建或查看令牌。",
    },
  },
};
