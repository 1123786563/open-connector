import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ClickMeeting",
  description: "网络研讨会、在线会议与报名参会管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CLICKMEETING_API_KEY",
      description:
        "ClickMeeting API 密钥，在 X-Api-Key 请求头中发送。在 ClickMeeting 账户设置中生成或查看：https://account-panel.clickmeeting.com/account/details#api",
    },
  },
};
