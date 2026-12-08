import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Perplexity",
  description: "网页搜索与基于在线来源的 AI 回答",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PPLX_API_KEY",
      description:
        "Perplexity API 密钥，用于 Authorization Bearer 请求头。在设置 > </> API 中生成：https://www.perplexity.ai/help-center/en/articles/10352995-api-settings",
    },
  },
};
