import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "CustomGPT.ai",
  description: "基于已配置业务知识回答问题的 AI 智能体",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CUSTOMGPT_API_KEY",
      description:
        "CustomGPT API 密钥，作为 Authorization Bearer 令牌发送。可在 CustomGPT 个人资料 API 标签页创建：https://app.customgpt.ai/profile#api。",
    },
  },
};
