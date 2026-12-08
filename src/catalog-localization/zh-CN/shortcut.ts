import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Shortcut",
  description: "通过需求、史诗与工作流规划软件项目",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "shortcut_api_token",
      description:
        "Shortcut API 令牌，随 Shortcut-Token 请求头发送。请在 Shortcut 的“设置 > API 令牌”中创建，并在官方 REST API 指南中确认认证约定：https://developer.shortcut.com/api/rest/v3#Authentication。",
    },
  },
};
