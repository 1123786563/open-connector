import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Listmonk",
  description: "自托管电子简报与订阅列表管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "LISTMONK_API_TOKEN",
      description: "在 Listmonk 的“管理员 > 用户”中新建 API 用户，并填写该用户的访问令牌。",
    },
  },
};
