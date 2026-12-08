import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Handelsregister AI",
  description: "德国商业登记查询与企业信息分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_API_KEY",
      description:
        "在 x-api-key 头中发送的 Handelsregister AI API 密钥。注册并从官方仪表板复制密钥：https://handelsregister.ai/en/dashboard。",
    },
  },
};
