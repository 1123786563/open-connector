import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Semantic Scholar",
  description: "学术论文搜索与研究文献发现",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SEMANTIC_SCHOLAR_API_KEY",
      description:
        "Semantic Scholar API 密钥，在 x-api-key 请求头中发送。从官方 API 页面申请密钥：https://www.semanticscholar.org/product/api#api-key-form。",
    },
  },
};
