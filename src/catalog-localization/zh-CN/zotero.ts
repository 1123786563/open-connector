import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Zotero",
  description: "研究资料收集、整理与参考文献管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ZOTERO_API_KEY",
      description:
        "Zotero API 密钥，通过 Zotero-API-Key 请求头发送。可在 https://www.zotero.org/settings/keys 创建专用密钥并复制用户 ID。",
    },
  },
};
