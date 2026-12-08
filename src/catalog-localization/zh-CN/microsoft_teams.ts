import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Microsoft Teams",
  description: "以登录用户身份读取 Microsoft Teams 团队、频道和聊天；机器人会话请使用 Microsoft Teams Bot。",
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
