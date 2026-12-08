import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "OrcaRouter",
  description: "统一 AI 对话模型与向量服务",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sk-orca-...",
      description: "OrcaRouter API 密钥，用于 Authorization Bearer 头。从 https://www.orcarouter.ai/console 获取。",
    },
  },
};
