import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Gist",
  description: "支持版本管理的代码片段与文件分享",
  auth: {
    api_key: {
      label: "个人访问令牌",
      description:
        "用于 Authorization Bearer 请求头的 GitHub 个人访问令牌。在 https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens 创建或管理。",
    },
  },
};
