import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Fomo",
  description: "基于客户事件的网站社会证明通知",
  auth: {
    api_key: {
      label: "认证令牌",
      placeholder: "FOMO_AUTH_TOKEN",
      description:
        "Fomo 认证令牌，通过 Authorization: Token <token> 请求头发送。在 Fomo 的“设置 > 站点”中找到所选网站的令牌：https://docs.fomo.com/reference/fomo-api-auth-token",
    },
  },
};
