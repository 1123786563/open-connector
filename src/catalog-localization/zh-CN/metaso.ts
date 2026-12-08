import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Metaso",
  description: "AI 网页搜索与基于来源的研究问答",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "mk-xxxxxxxxxxxxxxxx",
      description:
        "Metaso API 密钥，用于 Authorization Bearer 请求头。可在 API 密钥页面创建或复制：https://metaso.cn/search-api/api-keys",
    },
  },
};
