import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Aircall",
  description: "面向客户服务团队的企业电话与通话管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "AIRCALL_API_TOKEN",
      description:
        "用作 Basic Auth 密码的 Aircall API 令牌。在 Aircall Dashboard 的集成页面生成或查看 API 凭据：https://dashboard.aircall.io/integrations/api。",
    },
  },
};
