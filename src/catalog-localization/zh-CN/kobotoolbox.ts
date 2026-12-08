import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "KoboToolbox",
  description: "问卷数据采集与实地调查管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "您的 KoboToolbox API 令牌",
      description:
        "用于 Authorization 请求头的 KoboToolbox API 令牌。请从您的账户安全设置中复制：https://support.kobotoolbox.org/api.html#api-token。",
    },
  },
};
