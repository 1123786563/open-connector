import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Apiframe",
  description: "AI 图片、视频与音乐生成服务",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "afk_...",
      description:
        "Apiframe API 密钥，通过 X-API-Key 请求头发送。可在官方控制台创建和管理：https://console.apiframe.ai/。",
    },
  },
};
