import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Luma",
  description: "活动日历、报名与来宾管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "luma_api_key",
      description:
        "Luma API 密钥，随 x-luma-api-key 请求头发送。从 Luma 日历 API 密钥设置为日历生成密钥：https://luma.com/calendar/manage/api-keys。",
    },
  },
};
