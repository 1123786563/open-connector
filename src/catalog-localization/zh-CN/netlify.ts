import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Netlify",
  description: "网站托管、自动构建与部署管理",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "nfp_...",
      description:
        "Netlify 个人访问令牌，用于 Authorization Bearer 头。从用户设置 > 应用程序 > 个人访问令牌中创建或管理令牌：https://app.netlify.com/user/applications#personal-access-tokens。",
    },
  },
};
