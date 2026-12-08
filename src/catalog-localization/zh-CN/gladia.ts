import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Gladia",
  description: "音视频转录与语言内容分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "gladia_api_key",
      description:
        "Gladia API 密钥，通过 x-gladia-key 请求头发送。请在 Gladia 控制台的 API 密钥页面创建或复制：https://app.gladia.io/settings/api-keys",
    },
  },
};
