import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Paradym",
  description: "数字凭证签发与验证流程",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PARADYM_API_KEY",
      description:
        "Paradym API 密钥，在 X-Access-Token 头中发送。从 Paradym 仪表板创建和管理 API 密钥，如 API 认证文档所述：https://docs.paradym.id/api-and-dashboard/interacting-with-the-api。",
    },
  },
};
