import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "fal.ai",
  description: "支持异步推理流程的生成式媒体模型",
  auth: {
    api_key: {
      label: "API 密钥",
      description: "fal.ai API 密钥，通过 Authorization Key 头发送。可从 https://fal.ai/dashboard/keys 获取。",
    },
  },
};
