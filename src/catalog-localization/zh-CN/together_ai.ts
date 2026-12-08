import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Together AI",
  description: "托管 AI 模型推理与文本向量生成",
  auth: {
    api_key: {
      label: "API 密钥",
      description:
        "Together AI 项目 API 密钥，用于 Authorization Bearer 请求头。在项目 API 密钥设置中创建或管理密钥：https://api.together.ai/settings/projects/~current/api-keys。",
    },
  },
};
