import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "mymind",
  description: "个人笔记、书签与视觉灵感收藏",
  auth: {
    custom_credential: {
      fields: {
        keyId: {
          label: "密钥 ID",
          placeholder: "您的 mymind 访问密钥 ID",
          description: "在 mymind 中创建访问密钥时显示的 ID。",
        },
        keySecret: {
          label: "Key Secret",
          placeholder: "您的 Base64 编码 mymind Key Secret",
          description: "与访问密钥一起显示的 Key Secret。mymind 仅在创建密钥时显示。",
        },
      },
    },
  },
};
