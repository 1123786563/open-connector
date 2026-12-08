import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ngrok",
  description: "安全网络隧道与公开应用端点",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ngrok_api_key",
      description:
        "ngrok Admin API 密钥，用于 Authorization Bearer 头。在 ngrok 仪表板的 API 密钥页面上创建您的第一个密钥：https://dashboard.ngrok.com/api/keys。",
    },
  },
};
