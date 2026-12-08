import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Griptape",
  description: "AI 助手部署与工作流执行管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "GRIPTAPE_API_KEY",
      description:
        "Griptape Cloud API 密钥，用作 Authorization 头中的 Bearer 令牌。请在 Griptape Cloud 中创建或查看密钥：https://cloud.griptape.ai/configuration/api-keys",
    },
  },
};
