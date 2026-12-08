import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Neon AI Gateway",
  description: "通过 Neon 分支网关调用 AI 模型",
  auth: {
    api_key: {
      label: "网关令牌",
      placeholder: "nt_live_...",
      description:
        "在 Neon Console 的 Connect > AI Gateway 中创建具有 ai_gateway:invoke 权限的分支凭据：https://neon.com/docs/ai-gateway/authentication。",
    },
  },
};
