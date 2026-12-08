import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Raygun",
  description: "结合错误与部署信息的应用崩溃监控",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "RAYGUN_PAT",
      description:
        "Raygun 个人访问令牌，用作 Bearer 令牌。在 Raygun 的我的设置 > 个人访问令牌中创建：https://raygun.com/documentation/accounts-billing/your-settings/#personal-access-tokens。",
    },
  },
};
