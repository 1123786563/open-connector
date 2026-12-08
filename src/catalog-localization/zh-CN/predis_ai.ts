import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Predis.ai",
  description: "使用 AI 生成品牌社交媒体内容",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_PREDIS_AI_API_KEY",
      description:
        "Predis.ai API 密钥，随 Authorization 请求头发送。在 Predis.ai 应用的“定价与账户”->“Rest API”中生成：https://app.predis.ai。",
    },
  },
};
