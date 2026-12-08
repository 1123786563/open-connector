import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "folk",
  description: "人员、企业与联系人分组的关系管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "FOLK_API_KEY",
      description:
        "Folk API 密钥，通过 Authorization: Bearer 请求头发送。在你的工作区 API 设置中创建和管理：https://app.folk.app/apps/contacts/network/settings/api-keys",
    },
  },
};
