import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SendFox",
  description: "邮件通讯、联系人列表与订阅者管理",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "sendfox_pat_...",
      description:
        "SendFox 个人访问令牌，随 Authorization Bearer 请求头发送。从你的 SendFox OAuth 设置中创建或管理令牌：https://sendfox.com/account/oauth。",
    },
  },
};
