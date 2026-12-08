import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Harvest",
  description: "项目工时跟踪与可计费工作管理",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "harvest_pat_xxx",
      description:
        "用于 Authorization Bearer 头的 Harvest 个人访问令牌。在 Harvest ID 的开发者部分创建，Harvest 还会在那里显示你的账户 ID：https://help.getharvest.com/api-v2/authentication-api/authentication/authentication/",
    },
  },
};
