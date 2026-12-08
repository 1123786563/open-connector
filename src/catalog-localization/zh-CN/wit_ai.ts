import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Wit.ai",
  description: "面向对话应用的自然语言理解",
  auth: {
    api_key: {
      label: "Wit.ai API 令牌",
      placeholder: "来自 Wit.ai 设置的 Bearer 令牌",
      description:
        "用于访问 HTTP API 的 Wit.ai Bearer 令牌。在 https://wit.ai/apps 创建或打开您的应用，并从应用设置中复制服务器访问令牌。",
    },
  },
};
