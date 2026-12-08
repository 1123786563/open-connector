import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Eagle Doc",
  description: "发票、收据与 PDF 财务文档 OCR 识别",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "EAGLE_DOC_API_KEY",
      description:
        "用于 `api-key` 请求头的 Eagle Doc API 密钥。订阅并登录 Eagle Doc API 控制台后复制：https://www.eagle-doc.com/app/apis/#/auth/login",
    },
  },
};
