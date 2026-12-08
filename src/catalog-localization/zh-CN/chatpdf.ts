import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ChatPDF",
  description: "附页码引用的 PDF 文档问答",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sec_...",
      description:
        "ChatPDF API 密钥，在 x-api-key 请求头中发送。登录后在 ChatPDF 后端 API 文档中查看您的密钥：https://www.chatpdf.com/docs/api/backend。",
    },
  },
};
