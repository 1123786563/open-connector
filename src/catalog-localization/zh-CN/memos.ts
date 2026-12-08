import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Memos",
  description: "自托管 Markdown 笔记与个人知识记录",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "memos_pat_...",
      description:
        "Memos 个人访问令牌，作为 Bearer 凭据发送。在 Memos 账户设置中创建；官方 API 指南见 https://usememos.com/docs/api/latest。",
    },
  },
};
