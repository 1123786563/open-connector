import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Lokalise",
  description: "软件本地化项目与多语言译文管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "LOKALISE_API_TOKEN",
      description:
        "Lokalise API 令牌，随 X-Api-Token 请求头发送。从“个人资料设置 > API 令牌”创建或复制令牌；Lokalise 文档见 https://developers.lokalise.com/reference/api-authentication。",
    },
  },
};
