import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mediastack",
  description: "实时新闻搜索与国际新闻来源数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "mediastack_api_key",
      description: "Mediastack API 密钥，通过 access_key 查询参数发送。在 https://mediastack.com/dashboard 中查找。",
    },
  },
};
