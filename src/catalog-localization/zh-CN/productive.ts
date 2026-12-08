import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Productive",
  description: "面向服务团队的项目任务与工时管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "productive_api_token",
      description:
        "Productive API 令牌，随 X-Auth-Token 请求头发送。在 Productive 的“设置”->“API 集成”->“生成新令牌”下生成：https://developer.productive.io/guides/authorization。",
    },
  },
};
