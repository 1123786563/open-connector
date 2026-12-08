import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "n8n",
  description: "应用集成与业务工作流自动化",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "N8N_API_KEY",
      description:
        "n8n API 密钥，通过 X-N8N-API-KEY 请求头发送。在 n8n 用户设置中创建或查看 API 密钥：https://docs.n8n.io/api/authentication/。",
    },
  },
};
