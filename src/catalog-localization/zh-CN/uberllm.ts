import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "MartLLM",
  description: "用于生成与推理的统一 AI 模型访问",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ull_...",
      description:
        "在 https://martllm.com/signup 创建 API 密钥。请求使用 Bearer 鉴权；市场推理通常需要账户额度；BYOK 请求不使用 MartLLM 额度。",
    },
  },
};
