import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "API Route",
  description: "AI 模型访问与对话内容生成",
  auth: {
    api_key: {
      label: "API Key",
      placeholder: "sk-...",
      description: "Create an API key at https://www.api-route.com/api-keys. Inference requires account credit.",
    },
  },
};
