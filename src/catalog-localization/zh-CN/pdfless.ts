import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Pdfless",
  description: "基于模板的文档生成与 PDF 流程",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "pdfless_api_key",
      description: "Pdfless API 密钥，通过 apikey 请求头发送。获取方式见 https://docs.pdfless.com/authentication。",
    },
  },
};
