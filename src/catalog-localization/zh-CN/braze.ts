import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Braze",
  description: "客户互动营销与多渠道旅程管理",
  auth: {
    api_key: {
      label: "REST API 密钥",
      placeholder: "BRAZE_REST_API_KEY",
      description:
        "Braze REST API 密钥，随 Authorization: Bearer <key> 发送。请在 Braze 的“设置”>“API 与标识符”>“API 密钥”下创建或查看 REST API 密钥：https://www.braze.com/docs/api/basics。",
    },
  },
};
