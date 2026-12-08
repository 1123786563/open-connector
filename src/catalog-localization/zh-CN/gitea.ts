import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Gitea",
  description: "Git 仓库托管与软件开发协作",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "gitea_pat_xxx",
      description:
        "Gitea 个人访问令牌。在您的 Gitea 实例的用户设置 > 应用程序 > 管理访问令牌中创建，详见 https://docs.gitea.com/development/api-usage",
    },
  },
};
