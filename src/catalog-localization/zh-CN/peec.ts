import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Peec AI",
  description: "AI 搜索中的品牌可见度与引用分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PEEC_API_KEY",
      description:
        "Peec AI Customer API 密钥，通过 X-API-Key 请求头发送。在 https://app.peec.ai/api-keys 创建公司级或项目级密钥。",
    },
  },
};
