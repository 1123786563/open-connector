import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "HTML/CSS to Image",
  description: "根据 HTML、CSS 与网页生成托管图片",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "APIKey",
      description:
        "用作 HTTP Basic 密码的 HTML/CSS to Image API 密钥。请从仪表板连同您的用户 ID 一起复制：https://htmlcsstoimage.com/dashboard",
    },
  },
};
