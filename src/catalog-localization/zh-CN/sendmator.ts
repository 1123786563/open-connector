import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Sendmator",
  description: "营销联系人整理与订阅者资料管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sk_live_...",
      description:
        "Sendmator API 密钥，在 X-API-Key 请求头中发送。登录 Sendmator 应用后创建或查看 API 密钥：https://app.sendmator.com。",
    },
  },
};
