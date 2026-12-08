import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Writer",
  description: "面向企业写作与内容生成的 AI 语言模型",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "WRITER_API_KEY",
      description:
        "用于 Authorization Bearer 头的 Writer API 密钥。在 AI Studio 管理设置 > API 密钥中创建：https://app.writer.com/aistudio。",
    },
  },
};
