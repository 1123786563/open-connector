import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Docker Hub",
  description: "容器镜像仓库、标签与分发管理",
  auth: {
    api_key: {
      label: "凭据",
      placeholder: "username:dckr_pat_xxx 或 organization:dckr_oat_xxx",
      description:
        "输入 `<identifier>:<secret>`，连接器将用它换取 Docker Hub Bearer 令牌。使用 Docker 用户名加密码或来自 https://docs.docker.com/security/access-tokens/ 的个人访问令牌，或使用组织名称加来自 https://docs.docker.com/enterprise/security/access-tokens/ 的组织访问令牌。",
    },
  },
};
