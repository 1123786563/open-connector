import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "DeepL",
  description: "跨多种语言的文本翻译服务",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DEEPL_API_KEY",
      description:
        "DeepL API 密钥，通过 DeepL-Auth-Key 授权方案发送。可在 DeepL API 账户的“API 密钥与限制”标签页中查找和管理：https://developers.deepl.com/docs/getting-started/managing-api-keys。",
    },
  },
};
