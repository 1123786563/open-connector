import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "CodeRabbit",
  description: "AI 代码评审与合并请求评审分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "cr-xxxxxxxxxx",
      description:
        "CodeRabbit API 密钥，通过 x-coderabbitai-api-key 请求头发送。可在 CodeRabbit 控制台创建或查看 API 密钥，并参阅官方 API 文档确认 REST API 认证约定：https://docs.coderabbit.ai/api-reference/users-list",
    },
  },
};
