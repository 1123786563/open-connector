import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Eventee",
  description: "活动议程、参会互动与报名记录",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "eventee_api_token",
      description:
        "Eventee API 令牌，用于 Authorization Bearer 请求头。在 Eventee Admin 的“设置 > 功能 > 公共 API”中生成：https://admin.eventee.co/。",
    },
  },
};
