import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Tick",
  description: "项目任务工时追踪与时间记录管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "TICK_API_TOKEN",
      description:
        "分配给 Tick 订阅角色的 API 令牌。通过官方 roles endpoint 获取令牌和订阅 ID：https://github.com/tick/tick-api/blob/master/sections/roles.md",
    },
  },
};
