import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "CastingWords",
  description: "异步处理与交付的人工音频转写",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CASTINGWORDS_API_KEY",
      description:
        "用于订购和获取转录的 CastingWords API 密钥。登录并从账户设置中复制 API 密钥：https://castingwords.com/customer/info。",
    },
  },
};
