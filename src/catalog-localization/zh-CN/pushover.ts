import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Pushover",
  description: "向手机及其他设备发送应用推送通知",
  auth: {
    api_key: {
      label: "应用 API 令牌",
      placeholder: "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p",
      description: "Pushover 应用 API 令牌，作为 token 参数用于应用、消息、群组和 glance 请求。",
    },
  },
};
