import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Vectera",
  description: "在线会议室、共享访问与会议配置",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "VECTERA_API_TOKEN",
      description:
        "Vectera API 令牌，作为 Authorization: Token <token> 发送。向 Vectera 支持请求令牌，然后在个人资料底部查看：https://www.vectera.com/profile/。",
    },
  },
};
