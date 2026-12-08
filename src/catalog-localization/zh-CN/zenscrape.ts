import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Zenscrape",
  description: "支持浏览器渲染的公开网站内容获取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ZENSCRAPE_API_KEY",
      description:
        "作为 apikey 查询参数传递的 Zenscrape API 密钥。可在 Zenscrape 应用中注册或查看您的密钥：https://app.zenscrape.com/register",
    },
  },
};
