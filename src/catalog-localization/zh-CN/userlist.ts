import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Userlist",
  description: "基于客户与企业事件的生命周期邮件通信",
  auth: {
    api_key: {
      label: "推送 API 密钥",
      placeholder: "USERLIST_PUSH_KEY",
      description:
        "用于 Authorization: Push <key> 头的 Userlist Push API 密钥。从你的 Userlist 账户的 Push 设置中复制：https://app.userlist.com/settings/push。",
    },
  },
};
