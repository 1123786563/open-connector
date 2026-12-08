import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "OnceHub",
  description: "预约页面与日程安排管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ONCEHUB_API_KEY",
      description:
        "OnceHub API 密钥，随 API-Key 请求头发送。在 OnceHub 的 Account Integrations > APIs & Webhooks 中创建：https://developers.oncehub.com/docs/overview/authentication",
    },
  },
};
