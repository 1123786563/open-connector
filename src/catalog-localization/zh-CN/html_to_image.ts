import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "HTML to Image",
  description: "HTML 渲染与网页图片截取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "your_api_key",
      description:
        "通过 X-API-Key 请求头发送的 HTML to Image API 密钥。请从 HTML to Image 仪表板获取：https://app.html2img.com/dashboard",
    },
  },
};
