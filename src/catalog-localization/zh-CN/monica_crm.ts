import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Monica CRM",
  description: "个人关系管理与联系人交往记录",
  auth: {
    api_key: {
      label: "个人 OAuth 令牌",
      placeholder: "Monica 个人 OAuth 令牌",
      description:
        "Monica 个人 OAuth 令牌，作为 Bearer 凭据发送。从 Monica 账户的 API 设置中创建令牌；参见官方认证文档：https://www.monicahq.com/api。",
    },
  },
};
