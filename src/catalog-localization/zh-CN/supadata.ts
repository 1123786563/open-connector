import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Supadata",
  description: "用于研究的视频转录与网页内容提取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SUPADATA_API_KEY",
      description:
        "Supadata API 密钥，通过 x-api-key 请求头发送。在 Supadata 仪表板中创建或查看密钥：https://dash.supadata.ai",
    },
  },
};
