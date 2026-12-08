import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Moosend",
  description: "邮件营销活动与订阅列表管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MOOSEND_API_KEY",
      description:
        "Moosend API 密钥，作为 apikey 查询参数发送。请在 Moosend 账户的“更多 > 设置 > API 密钥”中复制：https://docs.moosend.com/api-documentation/articles/KnowledgeBase/54552-Authenticate-a-Moosend-API-request",
    },
  },
};
