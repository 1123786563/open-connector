import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Laravel Cloud",
  description: "Laravel 应用托管与部署管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "LARAVEL_CLOUD_API_TOKEN",
      description:
        "Laravel Cloud API 令牌，用于 Authorization: Bearer 请求头。可从 Laravel Cloud 组织设置的 API 令牌中创建：https://cloud.laravel.com/docs/api/authentication",
    },
  },
};
