import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ServerAvatar",
  description: "组织服务器与应用托管管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "SERVERAVATAR_API_TOKEN",
      description:
        "ServerAvatar API 令牌，随 Authorization: Bearer 请求头发送。在账户 > 管理中启用 API 访问并复制令牌：https://serveravatar.com/introducing-serveravatar-api/。",
    },
  },
};
