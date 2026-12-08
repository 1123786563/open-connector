import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "CloudGPU",
  description: "用于生成与推理的统一 AI 模型访问",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "cgw-sk-...",
      description: "在 https://cloudgpu.app/api/console 创建 API 密钥。请求使用 Bearer 鉴权；推理需要账户额度。",
    },
  },
};
