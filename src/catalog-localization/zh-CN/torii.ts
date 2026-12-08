import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Torii",
  description: "SaaS 应用清单与软件许可证管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TORII_API_KEY",
      description:
        "Torii API 密钥，作为 Bearer 令牌放在 Authorization 请求头中发送。在 Torii 设置 > API 访问中生成：https://app.toriihq.com/team/settings/apiAccess。",
    },
  },
};
