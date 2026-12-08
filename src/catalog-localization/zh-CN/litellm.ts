import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "LiteLLM",
  description: "统一 AI 模型网关与用量管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sk-...",
      description:
        "在 LiteLLM 管理界面或通过 POST /key/generate 创建虚拟密钥；主密钥也可用于推理。参考 https://docs.litellm.ai/docs/proxy/virtual_keys。",
    },
  },
};
