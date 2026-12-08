import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Formstack",
  description: "数字表单与结构化提交流程管理",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "fs_pat_...",
      description:
        "用于 Authorization Bearer 头的 Formstack 个人访问令牌。按照官方指南创建和管理令牌：https://help.formstack.com/s/article/Formstack-Personal-Access-Tokens",
    },
  },
};
