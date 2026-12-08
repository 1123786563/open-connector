import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Ringba",
  description: "呼入电话追踪与营销活动管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "RINGBA_API_TOKEN",
      description:
        "Ringba API 令牌，用于 Authorization: Token 头。从 Ringba 门户的 API 令牌页面创建令牌；参见 https://developers.ringba.com/ 的“入门”部分。",
    },
  },
};
