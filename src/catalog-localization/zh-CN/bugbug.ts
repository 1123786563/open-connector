import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "BugBug",
  description: "浏览器测试自动化与执行历史跟踪",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "bugbug_token",
      description:
        "BugBug API 令牌，用于 Authorization: Token <token> 请求头。在 BugBug Web 应用的“集成”选项卡中找到：https://docs.bugbug.io/running-tests/running-via-api。",
    },
  },
};
