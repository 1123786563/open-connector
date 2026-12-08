import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Better Stack",
  description: "故障事件监控、响应协作与升级管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "bst_...",
      description:
        "Better Stack API 令牌，用于 Authorization Bearer 请求头。请在 Better Stack 的“API 令牌”中创建：https://betterstack.com/docs/errors/api/getting-api-token/。",
    },
  },
};
