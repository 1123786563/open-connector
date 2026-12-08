import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Hashnode",
  description: "开发者博客与技术内容发布",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "hashnode_pat",
      description:
        "用作 Bearer 凭据的 Hashnode 个人访问令牌。在账户设置 > 开发者中创建或管理令牌：https://hashnode.com/settings/developer",
    },
  },
};
