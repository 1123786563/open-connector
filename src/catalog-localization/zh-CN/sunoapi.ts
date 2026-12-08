import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SunoAPI",
  description: "AI 音乐与歌词生成及音频处理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sunoapi_api_key",
      description:
        "SunoAPI API 密钥与 Authorization Bearer 标头一起使用。从 API 密钥管理页面创建或复制：https://sunoapi.org/api-key。",
    },
  },
};
