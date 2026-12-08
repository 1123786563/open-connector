import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "NetHunt",
  description: "CRM 档案、客户关系与销售跟进",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "nethunt_api_key",
      description:
        "NetHunt API 密钥，用作 HTTP 基本认证密码。从 NetHunt 个人资料设置中获取：https://help.nethunt.com/en/articles/4260105-where-to-get-nethunt-api-key。",
    },
  },
};
