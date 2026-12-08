import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Unipile",
  description: "统一访问消息账户与会话数据",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "UNIPILE_ACCESS_TOKEN",
      description:
        "Unipile 访问令牌，放在 X-API-KEY 请求头中发送。在 Unipile 控制台查看和管理访问令牌：https://dashboard.unipile.com/。",
    },
  },
};
