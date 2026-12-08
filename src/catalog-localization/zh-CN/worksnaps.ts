import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Worksnaps",
  description: "项目工时追踪、任务分配与工作报告",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "WORKSNAPS_API_TOKEN",
      description:
        "Worksnaps API 令牌，用于 HTTP Basic 认证，作为用户名，密码被忽略。可在“个人资料与设置 > Web 服务 API”中查找或重新生成：https://api.worksnaps.com/api_docs/api_token.html",
    },
  },
};
