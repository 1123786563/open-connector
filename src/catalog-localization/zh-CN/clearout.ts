import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Clearout",
  description: "邮箱验证与邮箱、域名质量检查",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "clearout_api_token",
      description:
        "用于 Authorization Bearer 头的 Clearout API 令牌。请在 Clearout 仪表板的开发者页面创建：https://docs.clearout.io/api-overview.html。",
    },
  },
};
