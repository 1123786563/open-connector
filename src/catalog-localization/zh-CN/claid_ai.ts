import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Claid AI",
  description: "商品图片处理、尺寸调整与格式转换",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CLAID_API_KEY",
      description:
        "Claid API 密钥，用于 Authorization Bearer 标头。请在 Claid API 密钥页面创建或管理：https://claid.ai/account/api",
    },
  },
};
