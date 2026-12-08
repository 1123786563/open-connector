import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Sendbird",
  description: "面向用户与会话频道的应用内消息基础设施",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "SENDBIRD_API_TOKEN",
      description:
        "Sendbird API 令牌，用于 Api-Token 请求头。在 Sendbird 仪表板的设置 > 应用 > 常规 > API 令牌中找到：https://sendbird.com/docs/chat/platform-api/v3/prepare-to-use-api。",
    },
  },
};
