import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "CNB（云原生构建）",
  description: "代码仓库、问题跟踪与协作构建流程",
  auth: {
    api_key: {
      label: "访问令牌",
      description:
        "在 https://cnb.cool/profile/token 创建个人访问令牌，并授权所需仓库和操作权限。连接时仅检查令牌非空，执行时由 CNB 验证。列出仓库需要 account-engage:r；私有仓库需要额外授权。",
    },
  },
};
