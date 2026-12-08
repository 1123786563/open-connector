import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Finlight",
  description: "附出版方信息与情绪标签的财经新闻",
  auth: {
    api_key: {
      label: "API 密钥",
      description: "在 https://app.finlight.me 的 API Keys 页面获取 Finlight API 密钥。请求通过 X-API-KEY 头鉴权。",
    },
  },
};
