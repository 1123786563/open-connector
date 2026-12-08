import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mixpanel",
  description: "分析事件、漏斗与留存的产品分析",
  auth: {
    api_key: {
      label: "服务账号 Secret",
      placeholder: "mixpanel_service_account_secret",
      description:
        "Mixpanel 服务账户密钥，用于项目范围查询 API 的 HTTP Basic 认证。从 Mixpanel 服务账户创建：https://developer.mixpanel.com/reference/service-accounts-api。",
    },
  },
};
