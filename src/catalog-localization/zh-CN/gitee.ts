import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  description: "Git 仓库托管与软件项目协作",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "Gitee 个人访问令牌",
      description: "用于调用 Gitee 公共 API V5 的个人访问令牌。",
    },
  },
};
