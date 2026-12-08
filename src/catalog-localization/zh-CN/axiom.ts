import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Axiom",
  description: "用于事件排查的日志与事件数据分析",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "axiom_api_token",
      description:
        "用于 Authorization Bearer 头的 Axiom API 令牌。可在 Axiom 的“设置 > API 令牌”中创建或查看：https://app.axiom.co/",
    },
  },
};
