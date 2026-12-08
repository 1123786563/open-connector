import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Firecrawl",
  description: "面向结构化研究的网页抓取与内容提取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "fc-...",
      description:
        "Firecrawl API 密钥，用于 Authorization Bearer 请求头。请在 Firecrawl API 密钥页面创建：https://firecrawl.dev/app/api-keys。",
    },
  },
};
