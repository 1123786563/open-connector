import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Enormail",
  description: "邮件营销名单与活动互动分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ENORMAIL_API_KEY",
      description:
        "在 Enormail 账号页面创建 API 密钥：https://app.enormail.eu/account/api。密钥通过 HTTP Basic 认证用于 API 请求。",
    },
  },
};
