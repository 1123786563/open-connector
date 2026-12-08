import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "APIKO",
  description: "使用可用 AI 模型生成聊天回复",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "输入 API 密钥",
      description: "在 https://apiko.app/dashboard/apikeys 创建密钥并连接，推理会消耗预付余额。",
    },
  },
};
