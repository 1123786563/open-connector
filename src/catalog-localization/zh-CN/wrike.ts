import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Wrike",
  description: "协作式项目规划与团队工作管理",
  auth: {
    api_key: {
      label: "永久访问令牌",
      placeholder: "WRIKE_ACCESS_TOKEN",
      description:
        "作为 Authorization: Bearer 头发送的 Wrike 永久访问令牌。从你的 Wrike 工作区个人资料中的“应用与集成 > API”创建：https://developers.wrike.com/docs/mcp-legacy-authentication-pat。",
    },
  },
};
