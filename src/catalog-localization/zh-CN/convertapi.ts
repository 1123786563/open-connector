import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ConvertAPI",
  description: "支持版式与 OCR 处理的文档转换",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "CONVERTAPI_API_TOKEN",
      description:
        "作为 Bearer 令牌发送的 ConvertAPI API 令牌。请在 ConvertAPI 认证仪表板中创建和管理 API 令牌：https://www.convertapi.com/a/authentication。",
    },
  },
};
