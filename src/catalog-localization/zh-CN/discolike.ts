import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "DiscoLike",
  description: "企业资料、数字足迹与增长情报",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DISCOLIKE_API_KEY",
      description:
        "DiscoLike API 密钥，作为 X-API-Key 请求头发送。可在官方 DiscoLike 账户密钥页面创建或管理：https://app.discolike.com/account/management/keys。",
    },
  },
};
