import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Argo CD",
  description: "通过 Argo CD 检查应用健康并管理 Kubernetes 部署",
  auth: {
    api_key: {
      label: "API token",
      placeholder: "Argo CD API token",
      description:
        "使用 argocd proj role create-token 创建项目角色 token，或使用 argocd account generate-token 创建账号 token。参考 https://argo-cd.readthedocs.io/en/stable/operator-manual/user-management/。",
    },
  },
};
