import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Autoblogging.ai",
  description: "AI 文章生成与可选的内容发布流程",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "AUTOBLOGGING_AI_API_KEY",
      description:
        "Autoblogging.ai API 密钥，在 JSON 请求体中发送。可在 Autoblogging.ai 控制台的“API 密钥”部分管理密钥：https://dash.autoblogging.ai/",
    },
  },
};
