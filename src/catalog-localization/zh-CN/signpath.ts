import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SignPath",
  description: "代码签名自动化、签名策略与请求管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "signpath_api_token",
      description:
        "SignPath API 令牌，随 Authorization Bearer 请求头发送。从个人设置或 CI 用户账户生成，如 https://docs.signpath.io/users#interactive-api-token 所述。",
    },
  },
};
