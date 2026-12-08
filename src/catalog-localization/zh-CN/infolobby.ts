import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "InfoLobby",
  description: "支持结构化表格与记录管理的业务工作区",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "il_live_... 或 il_user_...",
      description:
        "InfoLobby 账户或个人 API 密钥，以 Bearer token 形式发送。在“账户 > API 密钥”下创建账户密钥，或在个人资料页面创建个人密钥：https://infolobby.com/api-docs/authentication",
    },
  },
};
