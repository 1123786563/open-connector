import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "pdf noodle",
  description: "使用可复用模板生成 PDF 并获取完成的文档",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "pdfnoodle_api_...",
      description:
        "在 https://app.pdfnoodle.com 的侧栏打开 API Keys，获取并粘贴密钥。设置指南：https://docs.pdfnoodle.com/api-reference/getting-started/authentication",
    },
  },
};
