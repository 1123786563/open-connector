import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Outlook 日历",
  description: "预约、会议邀请与共享日历排期",
  auth: {
    oauth2: {
      fields: {
        tenant: {
          label: "租户",
          placeholder: "common",
          description: "Microsoft 标识平台租户，例如 common、organizations、consumers 或具体租户 ID。",
        },
      },
    },
  },
};
