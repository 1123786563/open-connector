import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Toggl Track",
  description: "跨项目、任务与团队的工作时间追踪",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "toggl_api_token",
      description:
        "Toggl Track 个人 API 令牌，使用 HTTP Basic 身份验证作为 <apiToken>:api_token 发送。在您的个人资料页面底部找到或重置：https://support.toggl.com/en/articles/3116844-where-is-my-api-key-located",
    },
  },
};
