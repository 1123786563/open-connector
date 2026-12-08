import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Scrape Creators",
  description: "公开社交媒体内容与创作者数据获取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "您的 Scrape Creators API 密钥",
      description:
        "通过 x-api-key 头发送的 API 密钥。可在 Scrape Creators 控制台创建或查看：https://app.scrapecreators.com",
    },
  },
};
