import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TimeCamp",
  description: "员工工时追踪与任务项目报表",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "timecamp_api_token",
      description:
        "TimeCamp API 令牌，用于 Authorization: Bearer <token> 请求头。从 TimeCamp 用户设置页面复制：https://app.timecamp.com/app#/settings/users/me。",
    },
  },
};
