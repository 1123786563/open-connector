import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mattermost",
  description: "团队聊天、共享频道与话题协作",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "MATTERMOST_PERSONAL_ACCESS_TOKEN",
      description:
        "Mattermost 个人访问令牌，用于 Authorization: Bearer <token> 头。按照 https://developers.mattermost.com/integrate/reference/personal-access-token/ 中的说明，在 Mattermost 账户设置中创建或管理令牌。",
    },
  },
};
