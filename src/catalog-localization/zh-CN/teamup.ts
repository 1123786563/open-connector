import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Teamup 日历",
  description: "团队共享日历与活动协作排期",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TEAMUP_API_KEY",
      description:
        "Teamup API 密钥，通过 Teamup-Token 请求头发送。在 https://teamup.com/api-keys/request 申请免费密钥。",
    },
  },
};
