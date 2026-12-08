import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "PDF.co",
  description: "PDF 转换、文字提取与文档处理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PDF_CO_API_KEY",
      description:
        "PDF.co API 密钥，通过 x-api-key 请求头发送。登录 PDF.co 仪表盘复制或创建 API 密钥：https://app.pdf.co/。",
    },
  },
};
