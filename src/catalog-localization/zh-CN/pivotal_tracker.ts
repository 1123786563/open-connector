import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Pivotal Tracker",
  description: "敏捷项目规划与软件需求跟踪",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "pivotal_tracker_api_token",
      description:
        "Pivotal Tracker API 令牌，通过 X-TrackerToken 请求头发送。可在 Tracker 个人资料页面的 API Token 下查看或复制：https://www.pivotaltracker.com/profile",
    },
  },
};
