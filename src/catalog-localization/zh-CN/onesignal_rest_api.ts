import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "OneSignal",
  description: "定向推送通知与客户消息服务",
  auth: {
    api_key: {
      label: "应用 API 密钥",
      placeholder: "ONESIGNAL_APP_API_KEY",
      description:
        "用于应用级 REST API 请求的 OneSignal 应用 API 密钥，配合 Authorization: Key 头使用。可在目标应用的“设置 > 密钥与 ID”中找到：https://documentation.onesignal.com/docs/en/keys-and-ids",
    },
  },
};
