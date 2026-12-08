import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ClickUp",
  description: "通过 ClickUp API 管理任务和工作区；官方 MCP 工具请使用 ClickUp MCP。",
  auth: {
    api_key: {
      label: "个人 API 令牌",
      placeholder: "clickup_personal_token",
      description:
        "ClickUp 个人 API 令牌，通过 Authorization 请求头发送。可在设置 > 应用 中生成，或参阅 https://developer.clickup.com/docs。",
    },
  },
};
