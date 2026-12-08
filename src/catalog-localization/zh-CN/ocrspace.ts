import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "OCR.space",
  description: "面向图片与 PDF 的光学字符识别",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "OCRSPACE_API_KEY",
      description: "OCR.space API 密钥，随 apikey 请求头发送。从 API 注册页面获取：https://ocr.space/ocrapi",
    },
  },
};
