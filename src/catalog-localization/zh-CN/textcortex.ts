import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TextCortex",
  description: "用于对话式文本生成的 AI 语言模型",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TEXTCORTEX_API_KEY",
      description:
        "TextCortex API 密钥，作为 Bearer 令牌发送。从您的 TextCortex API 密钥页面创建或复制：https://app.textcortex.com/user/api-keys",
    },
  },
};
