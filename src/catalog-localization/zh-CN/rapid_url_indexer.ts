import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Rapid URL Indexer",
  description: "提交 URL 进行索引，跟踪项目进度、报告和额度。",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "RAPID_URL_INDEXER_API_KEY",
      description:
        "从 My Projects 获取 API 密钥：https://rapidurlindexer.com/my-account/rui-projects/。密钥通过 X-API-Key 请求头发送。",
    },
  },
};
