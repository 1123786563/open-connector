import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Dynalist",
  description: "层级大纲、笔记与个人任务整理",
  auth: {
    api_key: {
      label: "API secret token",
      placeholder: "Dynalist API secret token",
      description: "从 https://dynalist.io/developer 获取 API secret token。该凭据可访问你的 Dynalist 账户。",
    },
  },
};
