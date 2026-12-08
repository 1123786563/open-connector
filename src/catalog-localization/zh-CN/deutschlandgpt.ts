import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "DeutschlandGPT",
  description: "语言模型对话回复与文本向量生成",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DEUTSCHLANDGPT_API_KEY",
      description:
        "DeutschlandGPT 平台 API 密钥，用作 Bearer 令牌。在平台 API 仪表板中创建和管理密钥：https://dialog.deutschlandgpt.de/platform-api。",
    },
  },
};
