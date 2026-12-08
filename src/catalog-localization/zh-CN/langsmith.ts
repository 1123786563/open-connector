import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "LangSmith",
  description: "AI 应用追踪、评测与数据集管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "LANGSMITH_API_KEY",
      description:
        "LangSmith API 密钥，通过 X-Api-Key 请求头发送。可在 LangSmith 设置的 API 密钥页面创建 PAT 或服务密钥：https://smith.langchain.com/settings",
    },
  },
};
