import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Evenium",
  description: "活动嘉宾名单、邀请与出席状态管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "evenium_api_key",
      description:
        "Evenium API 密钥或访问令牌，随 X-Evenium-Token 请求头发送。从您的 Evenium 个人资料中获取：https://evenium.com/ng/member/myAccount/myAccount.jsf?open=apikey 或 evenium.net 上的 https://evenium.net/ng/person/home/index.jsf?open=profile-apikey。",
    },
  },
};
