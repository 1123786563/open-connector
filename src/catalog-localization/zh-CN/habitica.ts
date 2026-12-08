import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Habitica",
  description: "游戏化任务管理与个人习惯跟踪",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "HABITICA_API_TOKEN",
      description:
        "用于 x-api-key 头的 Habitica API 令牌，用于经过身份验证的 API v3 请求。登录后在设置 > API 中查找或重置，然后遵循官方 API 文档：https://habitica.com/apidoc/",
    },
  },
};
