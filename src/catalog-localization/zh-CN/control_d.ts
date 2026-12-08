import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Control D",
  description: "DNS 筛选配置与自定义主机名规则",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "ctrld_api_token",
      description:
        "用于 Authorization Bearer 标头的 Control D API 令牌。在 Control D 仪表板的 API 页面创建和管理：https://docs.controld.com/docs/org-api",
    },
  },
};
