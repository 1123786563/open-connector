import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Octopus Deploy",
  description: "软件发布编排与部署管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "API-...",
      description:
        "Octopus Deploy API 密钥，通过 X-Octopus-ApiKey 头发送。从 Octopus Web 门户的个人资料中的“我的 API 密钥”下创建或复制密钥：https://octopus.com/docs/octopus-rest-api/how-to-create-an-api-key。",
    },
  },
};
