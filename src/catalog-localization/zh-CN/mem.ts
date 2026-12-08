import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mem",
  description: "可搜索的个人笔记与知识整理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MEM_API_KEY",
      description:
        "Mem API 密钥，作为 Bearer 令牌发送。在 Mem 设置的 API 部分创建或查看：https://app.mem.ai/settings/api。",
    },
  },
};
