import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "PDFMonkey",
  description: "根据模板与数据自动生成 PDF",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "pdfmonkey_secret_key",
      description:
        "PDFMonkey Secret API 密钥，与 Authorization Bearer 请求头一起使用。在 PDFMonkey 仪表板的 API 密钥页面上找到，如官方指南所述：https://pdfmonkey.io/docs/api/authentication/。",
    },
  },
};
