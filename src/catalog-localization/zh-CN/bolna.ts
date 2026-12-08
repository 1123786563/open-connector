import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Bolna",
  description: "语音智能体构建与对话通话自动化",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sk-...",
      description:
        "Bolna API 密钥，用于 Authorization Bearer 请求头。登录 Bolna 控制台，打开开发者选项，创建新的 API 密钥：https://platform.bolna.ai",
    },
  },
};
