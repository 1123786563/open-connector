import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Magileads",
  description: "销售拓客与联系人受众列表管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MAGILEADS_API_KEY",
      description:
        "Magileads API 密钥，随 X-API-Key 请求头发送。从 Magileads 账户的“设置”部分请求或查看 API 密钥：https://www.magileads.com/en/api/。",
    },
  },
};
