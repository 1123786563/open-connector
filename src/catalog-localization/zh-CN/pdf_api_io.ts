import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "PDF-API.io",
  description: "基于模板与结构化数据生成 PDF",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "pdf_api_io_token",
      description:
        "PDF-API.io API 令牌，与 Authorization Bearer 请求头一起使用。从官方 API 令牌页面创建：https://pdf-api.io/app/api-tokens。",
    },
  },
};
