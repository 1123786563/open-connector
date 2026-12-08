import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "NewsCatcher",
  description: "新闻索引搜索与媒体报道发现",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_NEWSCATCHER_API_KEY",
      description:
        "NewsCatcher News API 密钥，通过 x-api-token 头发送。从 https://www.newscatcherapi.com/news-api 请求试用访问或联系 NewsCatcher。",
    },
  },
};
