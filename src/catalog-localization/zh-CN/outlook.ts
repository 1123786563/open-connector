import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Outlook",
  description: "电子邮件通信、草稿与邮箱管理",
  auth: {
    oauth2: {
      fields: {
        tenant: {
          label: "租户",
          placeholder: "common",
          description: "要使用的 Microsoft 标识平台租户段，例如 common、organizations、consumers 或特定租户 ID。",
        },
      },
    },
  },
};
