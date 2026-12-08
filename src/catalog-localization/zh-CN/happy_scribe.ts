import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Happy Scribe",
  description: "自动及人工音频转录与字幕制作",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "HAPPY_SCRIBE_API_KEY",
      description:
        "作为 Bearer 令牌发送的 Happy Scribe API 密钥。从 Happy Scribe 账户的 API 部分获取：https://www.happyscribe.com/account。",
    },
  },
};
