import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TextRazor",
  description: "自然语言分析、实体提取与内容分类",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TEXTRAZOR_API_KEY",
      description:
        "用于 X-TextRazor-Key 请求头的 TextRazor API 密钥。在 https://www.textrazor.com/signup 注册获取 API 密钥。",
    },
  },
};
