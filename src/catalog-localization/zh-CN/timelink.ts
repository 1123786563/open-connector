import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "timelink",
  description: "面向服务工作的客户与项目工时追踪",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "TIMELINK_API_TOKEN",
      description:
        "通过 Authorization Bearer 请求头发送的 Timelink API 令牌。可在 Mein Konto > API-Tokens 中创建：https://docs.timelink.io/api",
    },
  },
};
