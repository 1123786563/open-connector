import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Needle",
  description: "可搜索文件集合与索引知识检索",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ndl_...",
      description:
        "Needle API 密钥，用于 x-api-key 头。在 Needle 设置中生成或管理：https://needle.app/dashboard/settings。",
    },
  },
};
