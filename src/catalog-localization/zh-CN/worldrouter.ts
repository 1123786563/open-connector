import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "WorldRouter",
  description: "用于生成与推理的统一 AI 模型访问",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sk-...",
      description:
        "在 https://www.worldrouter.ai/dashboard/api-keys 创建 API 密钥。请求使用 Bearer 鉴权；推理需要账户额度。",
    },
  },
};
