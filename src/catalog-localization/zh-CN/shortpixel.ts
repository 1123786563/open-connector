import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ShortPixel",
  description: "网站图片优化与内容分发",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SHORTPIXEL_API_KEY",
      description:
        "ShortPixel API 密钥，用于文档所述的查询字符串和基于路径的端点。您可以在 ShortPixel 仪表板或注册邮件中找到您的 API 密钥：https://shortpixel.com/knowledge-base/article/can-i-use-shortpixel-on-a-different-site-and-how-do-i-get-more-credits/",
    },
  },
};
