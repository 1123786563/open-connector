import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "API2PDF",
  description: "数字文档的 PDF 生成与格式转换",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "API2PDF_API_KEY",
      description:
        "API2PDF API 密钥，通过 Authorization 请求头发送。登录 API2PDF 门户获取密钥：https://portal.api2pdf.com/。",
    },
  },
};
