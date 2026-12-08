import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Weights & Biases",
  description: "机器学习实验追踪与 AI 应用可观测性",
  auth: {
    api_key: {
      label: "W&B API 密钥",
      placeholder: "粘贴您的 W&B API 密钥",
      description:
        "W&B API 密钥，作为 Authorization Bearer 令牌发送给 MCP 服务器。在 https://wandb.ai/authorize 创建或复制密钥。",
    },
  },
};
