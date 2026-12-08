import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Cheaper Inference",
  description: "AI 模型推理与对话内容生成",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ci_live_...",
      description:
        "Cheaper Inference API 密钥，通过 Authorization Bearer 请求头发送。在 https://cheaperinference.com/signup 注册后获取。",
    },
  },
};
