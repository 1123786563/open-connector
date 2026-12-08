import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "PostOnce",
  description: "在已连接社交账户上发布、定时发布并追踪帖子",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "po_live_...",
      description:
        "在 https://postonce.to/dashboard 的 Preferences > API Keys 创建密钥，并为这些操作授予 accounts:read、posts:read 和 posts:write。指南：https://docs.postonce.to/getting-started/authentication。",
    },
  },
};
