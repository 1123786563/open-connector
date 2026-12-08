import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "OneDrive",
  description: "云端文件存储与文档共享",
  auth: {
    oauth2: {
      fields: {
        tenant: {
          label: "租户",
          placeholder: "common",
          description: "要使用的 Microsoft 身份平台租户段，例如 common、organizations、consumers 或特定租户 ID。",
        },
      },
    },
  },
};
