import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Sling",
  description: "员工排班与工作任务协调",
  auth: {
    api_key: {
      label: "授权令牌",
      placeholder: "SLING_AUTHORIZATION_TOKEN",
      description:
        "Sling 授权令牌随 Authorization 标头发送。Sling 的 API 文档将其描述为 Sling 客户端请求标头中可见的授权令牌：https://api.getsling.com/。",
    },
  },
};
