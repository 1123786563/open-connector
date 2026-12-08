import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Microsoft To Do",
  description: "任务清单、截止日期与个人工作安排",
  auth: {
    oauth2: {
      fields: {
        tenant: {
          label: "租户",
          placeholder: "common",
          description: "要使用的 Microsoft 标识平台租户段，例如 common、organizations、consumers 或特定的租户 ID。",
        },
      },
    },
  },
};
